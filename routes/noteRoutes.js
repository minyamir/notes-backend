const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { 
  getNotes, 
  createNote, 
  updateNote, 
  deleteNote 
} = require('../controllers/noteController');

// Routes for /api/notes
router.get('/', auth, getNotes);
router.post('/', auth, createNote);

// Routes for /api/notes/:id
router.put('/:id', auth, updateNote);    // For Updating
router.delete('/:id', auth, deleteNote); // For Deleting

module.exports = router;