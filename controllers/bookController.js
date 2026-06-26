const Book = require('../models/Book');
const fs = require('fs');
const path = require('path');

// GET /books — list all books
exports.getAllBooks = async (req, res) => {
  try {
    const { search, category, sort } = req.query;

    let query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'title') sortOption = { title: 1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const books = await Book.find(query).sort(sortOption);
    const totalBooks = await Book.countDocuments();
    const totalValue = await Book.aggregate([
      { $group: { _id: null, total: { $sum: { $multiply: ['$price', '$quantity'] } } } },
    ]);

    const categories = [
      'All','Fiction','Non-Fiction','Science','Technology','Finance',
      'Self-Help','Biography','History','Children','Romance','Mystery','Fantasy','Other',
    ];

    res.render('books/index', {
      title: 'BookStore Management',
      books,
      totalBooks,
      totalInventoryValue: totalValue[0]?.total || 0,
      categories,
      currentSearch: search || '',
      currentCategory: category || 'All',
      currentSort: sort || '',
      success: req.query.success || null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
};

// GET /books/new — show add form
exports.getNewBookForm = (req, res) => {
  const categories = [
    'Fiction','Non-Fiction','Science','Technology','Finance',
    'Self-Help','Biography','History','Children','Romance','Mystery','Fantasy','Other',
  ];
  res.render('books/new', { title: 'Add New Book', categories, errors: [], formData: {} });
};

// POST /books — create a new book
exports.createBook = async (req, res) => {
  const categories = [
    'Fiction','Non-Fiction','Science','Technology','Finance',
    'Self-Help','Biography','History','Children','Romance','Mystery','Fantasy','Other',
  ];

  try {
    const { title, author, category, price, quantity, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const book = new Book({ title, author, category, price, quantity, description, image });
    await book.save();

    res.redirect('/books?success=Book+added+successfully!');
  } catch (err) {
    // Clean up uploaded file on validation error
    if (req.file) {
      fs.unlink(path.join(__dirname, '../uploads', req.file.filename), () => {});
    }

    const errors = err.errors
      ? Object.values(err.errors).map(e => e.message)
      : [err.message];

    res.status(400).render('books/new', {
      title: 'Add New Book',
      categories,
      errors,
      formData: req.body,
    });
  }
};

// GET /books/:id — view single book
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).render('404', { title: '404 - Book Not Found' });
    res.render('books/show', { title: book.title, book });
  } catch (err) {
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
};

// GET /books/:id/edit — show edit form
exports.getEditForm = async (req, res) => {
  const categories = [
    'Fiction','Non-Fiction','Science','Technology','Finance',
    'Self-Help','Biography','History','Children','Romance','Mystery','Fantasy','Other',
  ];
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).render('404', { title: '404 - Book Not Found' });
    res.render('books/edit', { title: 'Edit Book', book, categories, errors: [] });
  } catch (err) {
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
};

// PUT /books/:id — update a book
exports.updateBook = async (req, res) => {
  const categories = [
    'Fiction','Non-Fiction','Science','Technology','Finance',
    'Self-Help','Biography','History','Children','Romance','Mystery','Fantasy','Other',
  ];
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).render('404', { title: '404 - Book Not Found' });

    const { title, author, category, price, quantity, description } = req.body;

    // Handle image replacement
    let image = book.image;
    if (req.file) {
      // Delete old image
      if (book.image) {
        const oldPath = path.join(__dirname, '../uploads', book.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      image = req.file.filename;
    }

    book.title = title;
    book.author = author;
    book.category = category;
    book.price = price;
    book.quantity = quantity;
    book.description = description;
    book.image = image;

    await book.save();
    res.redirect('/books?success=Book+updated+successfully!');
  } catch (err) {
    if (req.file) {
      fs.unlink(path.join(__dirname, '../uploads', req.file.filename), () => {});
    }

    const book = await Book.findById(req.params.id).catch(() => null);
    const errors = err.errors
      ? Object.values(err.errors).map(e => e.message)
      : [err.message];

    res.status(400).render('books/edit', {
      title: 'Edit Book',
      book: book || req.body,
      categories,
      errors,
    });
  }
};

// DELETE /books/:id — delete a book
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (book && book.image) {
      const imgPath = path.join(__dirname, '../uploads', book.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    res.redirect('/books?success=Book+deleted+successfully!');
  } catch (err) {
    res.status(500).render('error', { title: 'Error', message: err.message });
  }
};
