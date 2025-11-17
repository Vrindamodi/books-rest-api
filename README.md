# Books REST API

A simple and elegant REST API built with Node.js and Express for managing a collection of books. This project demonstrates CRUD (Create, Read, Update, Delete) operations with in-memory data storage.

## Project Overview

This REST API allows you to:
- Retrieve all books
- Retrieve a specific book by ID
- Add new books
- Update existing books
- Delete books

All data is stored in-memory (no database required), making it perfect for learning and demonstration purposes.

## Technologies Used

- **Node.js**: JavaScript runtime environment
- **Express.js**: Fast, unopinionated web framework
- **Postman**: API testing tool

## Prerequisites

Before running this project, make sure you have:
- Node.js installed (v14 or higher) - [Download here](https://nodejs.org/)
- npm (comes with Node.js)
- Postman (optional, for testing) - [Download here](https://www.postman.com/downloads/)

## Installation & Setup

Follow these steps to get the project running:

### 1. Clone or Download the Repository

```bash
git clone <your-repository-url>
cd books-rest-api
```

### 2. Initialize the Project

```bash
npm init -y
```

### 3. Install Dependencies

```bash
npm install express
npm install --save-dev nodemon
```

### 4. Start the Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

You should see:
```
🚀 Server is running on http://localhost:3000
📚 Books API is ready to use!
```

## API Endpoints

### Base URL
```
http://localhost:3000
```

### 1. **GET** `/books`
Retrieve all books

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "title": "To Kill a Mockingbird",
      "author": "Harper Lee"
    },
    {
      "id": 2,
      "title": "1984",
      "author": "George Orwell"
    }
  ]
}
```

### 2. **GET** `/books/:id`
Retrieve a specific book by ID

**Example:** `GET /books/1`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee"
  }
}
```

### 3. **POST** `/books`
Add a new book

**Request Body:**
```json
{
  "title": "Harry Potter and the Sorcerer's Stone",
  "author": "J.K. Rowling"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book added successfully",
  "data": {
    "id": 4,
    "title": "Harry Potter and the Sorcerer's Stone",
    "author": "J.K. Rowling"
  }
}
```

### 4. **PUT** `/books/:id`
Update an existing book

**Example:** `PUT /books/1`

**Request Body:**
```json
{
  "title": "To Kill a Mockingbird (Updated)",
  "author": "Harper Lee"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 1,
    "title": "To Kill a Mockingbird (Updated)",
    "author": "Harper Lee"
  }
}
```

### 5. **DELETE** `/books/:id`
Delete a book

**Example:** `DELETE /books/1`

**Response:**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {
    "id": 1,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee"
  }
}
```

## Testing with Postman

### Import Collection (Manual Setup)

1. Open Postman
2. Create a new collection named "Books API"
3. Add requests for each endpoint:

#### GET All Books
- Method: `GET`
- URL: `http://localhost:3000/books`

#### GET Single Book
- Method: `GET`
- URL: `http://localhost:3000/books/1`

#### POST New Book
- Method: `POST`
- URL: `http://localhost:3000/books`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien"
}
```

#### PUT Update Book
- Method: `PUT`
- URL: `http://localhost:3000/books/1`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "Updated Title",
  "author": "Updated Author"
}
```

#### DELETE Book
- Method: `DELETE`
- URL: `http://localhost:3000/books/1`

## Project Structure

```
books-rest-api/
│
├── server.js          # Main application file
├── package.json       # Project dependencies and scripts
├── README.md         # Project documentation
└── .gitignore        # Git ignore file
```

## Key Concepts Demonstrated

### **REST API Principles**
- Proper use of HTTP methods (GET, POST, PUT, DELETE)
- Meaningful endpoint naming
- Appropriate HTTP status codes

### **Express.js Features**
- Routing
- Middleware (express.json())
- Request/Response handling
- Error handling

### **CRUD Operations**
- Create: POST /books
- Read: GET /books, GET /books/:id
- Update: PUT /books/:id
- Delete: DELETE /books/:id

### **Best Practices**
- Input validation
- Consistent API response format
- Proper HTTP status codes (200, 201, 400, 404)
- Clean, readable code with comments

## HTTP Status Codes Used

- `200 OK`: Successful GET, PUT, DELETE
- `201 Created`: Successful POST
- `400 Bad Request`: Invalid input
- `404 Not Found`: Resource not found


## Notes

- This API uses in-memory storage, so all data is lost when the server restarts
- The initial dataset includes 3 sample books
- Book IDs are auto-generated sequentially
- All string inputs are trimmed to remove leading/trailing whitespace
