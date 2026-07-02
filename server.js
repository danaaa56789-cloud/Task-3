// server.js
// A simple REST API to manage a list of books using Node.js + Express.
// Data is stored in memory (no database) — it resets whenever the server restarts.

const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// ---------------------------------------------
// In-memory "database"
// ---------------------------------------------
let books = [
  { id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'Dune', author: 'Frank Herbert' }
];

// Simple auto-incrementing id counter (based on current max id)
let nextId = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;

// ---------------------------------------------
// Root route (just a friendly landing message)
// ---------------------------------------------
app.get('/', (req, res) => {
  res.json({
    message: 'Books API is running 🚀',
    endpoints: {
      getAllBooks: 'GET /books',
      getOneBook: 'GET /books/:id',
      createBook: 'POST /books',
      updateBook: 'PUT /books/:id',
      deleteBook: 'DELETE /books/:id'
    }
  });
});

// ---------------------------------------------
// GET /books -> return all books
// ---------------------------------------------
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// ---------------------------------------------
// GET /books/:id -> return a single book by id
// (bonus endpoint, handy for testing)
// ---------------------------------------------
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  res.status(200).json(book);
});

// ---------------------------------------------
// POST /books -> add a new book
// Expects JSON body: { "title": "...", "author": "..." }
// ---------------------------------------------
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Both "title" and "author" are required.' });
  }

  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// ---------------------------------------------
// PUT /books/:id -> update an existing book by id
// Expects JSON body with any of: { "title": "...", "author": "..." }
// ---------------------------------------------
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  const { title, author } = req.body;

  if (!title && !author) {
    return res.status(400).json({ error: 'Provide at least "title" or "author" to update.' });
  }

  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json(book);
});

// ---------------------------------------------
// DELETE /books/:id -> remove a book by id
// ---------------------------------------------
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json({ message: 'Book deleted successfully', book: deletedBook });
});

// ---------------------------------------------
// Fallback for unknown routes
// ---------------------------------------------
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ---------------------------------------------
// Start the server
// ---------------------------------------------
app.listen(PORT, () => {
  console.log(`📚 Books API server running at http://localhost:${PORT}`);
});