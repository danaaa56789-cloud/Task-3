Books REST API (Node.js + Express)

A simple in-memory REST API for managing a list of books. No database required —
data lives in a JavaScript array and resets whenever the server restarts.

1. Setup

bash# 1. Move into the project folder
cd books-api

# 2. Install dependencies (Express)
npm install

# 3. Start the server
npm start
# or, for auto-restart on file changes:
npm run dev

The server runs at http://localhost:3000.

2. Data Model

Each book is a plain object:

json{ "id": 1, "title": "The Hobbit", "author": "J.R.R. Tolkien" }

The server seeds 3 books on startup so you have data to test with immediately.

3. Endpoints

MethodEndpointDescriptionBody (JSON)GET/booksGet all books—GET/books/:idGet a single book by id—POST/booksAdd a new book{ "title": "...", "author": "..." }PUT/books/:idUpdate a book by id{ "title": "...", "author": "..." } (either field)DELETE/books/:idDelete a book by id—

Status codes used


200 OK – successful GET / PUT / DELETE
201 Created – successful POST
400 Bad Request – missing required fields
404 Not Found – book id doesn't exist


4. Testing with Postman


Open Postman and create a new Collection called "Books API".
Add requests for each endpoint below (set the method + URL, and for POST/PUT
go to Body → raw → JSON and paste the example body).


GET all books

GET http://localhost:3000/books

GET one book

GET http://localhost:3000/books/1

POST a new book

POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "Brave New World",
  "author": "Aldous Huxley"
}

PUT (update) a book

PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "The Hobbit (Revised Edition)"
}

DELETE a book

DELETE http://localhost:3000/books/1
