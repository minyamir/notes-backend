const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  title: { 
    type: String, 
    required: true 
  },
  content: { 
    type: String, 
    required: true 
  }
}, { timestamps: true });

// CRITICAL: Make sure this line is exactly like this
module.exports = mongoose.model('Note', NoteSchema);