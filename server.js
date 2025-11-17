const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory storage for books
let books = [
  { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: 2, title: "1984", author: "George Orwell" },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
];

// Counter for generating unique IDs
let nextId = 4;

// GET /books - Retrieve all books
app.get('/books', (req, res) => {
  res.status(200).json({
    success: true,
    count: books.length,
    data: books
  });
});

// GET /books/:id - Retrieve a specific book by ID
app.get('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }
  
  res.status(200).json({
    success: true,
    data: book
  });
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  
  // Validation
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: "Please provide both title and author"
    });
  }
  
  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim()
  };
  
  books.push(newBook);
  
  res.status(201).json({
    success: true,
    message: "Book added successfully",
    data: newBook
  });
});

// PUT /books/:id - Update an existing book
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;
  
  const bookIndex = books.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }
  
  // Validation
  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: "Please provide both title and author"
    });
  }
  
  books[bookIndex] = {
    id: bookId,
    title: title.trim(),
    author: author.trim()
  };
  
  res.status(200).json({
    success: true,
    message: "Book updated successfully",
    data: books[bookIndex]
  });
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }
  
  const deletedBook = books.splice(bookIndex, 1)[0];
  
  res.status(200).json({
    success: true,
    message: "Book deleted successfully",
    data: deletedBook
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to Books REST API",
    version: "1.0.0",
    endpoints: {
      "GET /books": "Get all books",
      "GET /books/:id": "Get book by ID",
      "POST /books": "Add a new book",
      "PUT /books/:id": "Update a book",
      "DELETE /books/:id": "Delete a book"
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
  console.log(` Books API is ready to use!`);
});