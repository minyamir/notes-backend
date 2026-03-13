const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // 1. Validate input
    if (!username || !email || !password) {
      return res.status(400).json({ msg: 'Please enter all fields' });
    }

    // 2. Check for existing user
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    // 3. Create and save user
    user = new User({ username, email, password });
    await user.save();
    
    res.status(201).json({ msg: 'User registered successfully' });
  } catch (err) {
    console.error(err.message); // This will print the real error in your terminal
    res.status(500).json({ error: err.message }); // This sends the error to Postman
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await bcrypt.compare(password, user.password))) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, username: user.username });
  } else {
    res.status(400).json({ msg: 'Invalid credentials' });
  }
};