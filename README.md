# 📚 BookStore Management System

A full-featured web-based Book Store Management System built with Node.js, Express.js, MongoDB, EJS, and Multer — implementing complete CRUD operations for managing book inventory.

---

## 🎯 Problem Definition

A bookstore needs a digital solution to manage its inventory efficiently. The system should allow staff to add new books with cover images, view all books in a browsable interface, update book details and pricing, and delete records — all through a browser interface without any frontend frameworks.

---

## 🗂️ Folder Structure

```
bookstore/
├── app.js                    # Main Express entry point
├── package.json
├── README.md
│
├── config/
│   └── multerConfig.js       # Multer setup for image uploads
│
├── controllers/
│   └── bookController.js     # All CRUD logic
│
├── models/
│   └── Book.js               # Mongoose schema & model
│
├── routes/
│   └── bookRoutes.js         # Express route definitions
│
├── views/
│   ├── books/
│   │   ├── index.ejs         # List all books
│   │   ├── new.ejs           # Add book form
│   │   ├── edit.ejs          # Edit book form
│   │   └── show.ejs          # Single book detail
│   ├── partials/
│   │   ├── header.ejs        # Navigation & <head>
│   │   └── footer.ejs        # Footer & scripts
│   ├── 404.ejs
│   └── error.ejs
│
├── public/
│   ├── css/style.css         # Main stylesheet
│   └── js/main.js            # Client-side JS
│
└── uploads/                  # Uploaded book cover images
```

---

## ✨ Features

- **📖 Add Book** — Form with title, author, category, price, quantity, description, and cover image upload
- **📋 View All Books** — Card grid display with search, category filter, and sort options
- **✏️ Edit Book** — Pre-filled form for updating any field; image replacement supported
- **🗑️ Delete Book** — One-click delete with confirmation dialog; orphaned images auto-removed
- **🖼️ Image Upload** — Multer middleware stores cover images in `/uploads`; drag-and-drop support with live preview
- **📊 Inventory Stats** — Total books count, inventory value, and unit count
- **🔍 Search & Filter** — Real-time search by title/author, filter by category, sort by title/price
- **✅ Stock Indicators** — Visual badges for In Stock / Low Stock / Out of Stock
- **📱 Responsive** — Works on mobile, tablet, and desktop

---

## 🗃️ MongoDB Schema

```js
const bookSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true, maxlength: 200 },
  author:      { type: String, required: true, trim: true, maxlength: 100 },
  category:    {
    type: String,
    required: true,
    enum: ['Fiction','Non-Fiction','Science','Technology','Finance',
           'Self-Help','Biography','History','Children','Romance',
           'Mystery','Fantasy','Other']
  },
  price:       { type: Number, required: true, min: 0 },
  quantity:    { type: Number, required: true, min: 0, default: 0 },
  description: { type: String, trim: true, maxlength: 1000 },
  image:       { type: String, default: null },  // filename stored in /uploads
}, { timestamps: true });
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Nodemon (installed as dev dependency)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/bookstore-management.git
cd bookstore-management

# 2. Install dependencies
npm install

# 3. Set environment variables (optional)
# MONGO_URI defaults to mongodb://localhost:27017/bookstoreDB
export MONGO_URI="your-mongo-connection-string"

# 4. Start with nodemon (live reload)
npm run dev

# OR start normally
npm start
```

Visit **http://localhost:3000**

---

## 📸 Screenshots

> Add screenshots of:
> - Home page (book grid)
> - Add book form
> - Book detail page
> - Edit form

---

## 🛣️ API Routes

| Method | Route              | Description          |
|--------|--------------------|----------------------|
| GET    | `/books`           | List all books       |
| GET    | `/books/new`       | Add book form        |
| POST   | `/books`           | Create new book      |
| GET    | `/books/:id`       | View single book     |
| GET    | `/books/:id/edit`  | Edit book form       |
| PUT    | `/books/:id`       | Update book          |
| DELETE | `/books/:id`       | Delete book          |

---

## 🧰 Tech Stack

| Technology   | Purpose                     |
|--------------|-----------------------------|
| Node.js      | JavaScript runtime          |
| Express.js   | Web framework & routing     |
| MongoDB      | NoSQL database              |
| Mongoose     | ODM for MongoDB             |
| EJS          | Server-side templating      |
| Multer       | Image upload middleware     |
| Method-Override | PUT/DELETE via HTML forms |
| Nodemon      | Live server reload (dev)    |

---

## 💡 Example Book

```
Book Title:  Rich Dad Poor Dad
Author:      Robert Kiyosaki
Category:    Finance
Price:       ₹499
Quantity:    10
Description: A guide to financial independence...
Image:       [cover.jpg uploaded via Multer]
```
