const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const upload = require('../config/multerConfig');

// GET  /books          — List all books
router.get('/', bookController.getAllBooks);

// GET  /books/new      — Add book form
router.get('/new', bookController.getNewBookForm);

// POST /books          — Create book
router.post('/', upload.single('image'), bookController.createBook);

// GET  /books/:id      — View single book
router.get('/:id', bookController.getBook);

// GET  /books/:id/edit — Edit book form
router.get('/:id/edit', bookController.getEditForm);

// PUT  /books/:id      — Update book
router.put('/:id', upload.single('image'), bookController.updateBook);

// DELETE /books/:id    — Delete book
router.delete('/:id', bookController.deleteBook);

module.exports = router;
