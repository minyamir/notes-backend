const Note = require('../models/Note');

// Get all notes for the logged-in user
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error: Could not fetch notes' });
  }
};

// Create a new note
exports.createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ msg: 'Please provide both title and content' });
    }

    const note = new Note({ 
      title, 
      content, 
      user: req.user 
    });

    await note.save();
    res.status(201).json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server Error: Could not save note' });
  }
};

// Update a specific note
exports.updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    let note = await Note.findById(req.params.id);
    
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    
    // Authorization check
    if (note.user.toString() !== req.user) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    note = await Note.findByIdAndUpdate(
      req.params.id, 
      { $set: { title, content } }, 
      { new: true }
    );
    res.json(note);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Delete a specific note
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) return res.status(404).json({ msg: 'Note not found' });
    
    // Authorization check
    if (note.user.toString() !== req.user) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Note.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Note removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};