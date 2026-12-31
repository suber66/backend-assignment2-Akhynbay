https://github.com/suber66/backend-assignment2-Akhynbay

# Akhynbay Dias SE-2533 1 Books

## How to install and run

Need: Node.js version 22 or newer and Express 5 with npm. Also PostgreSQL 14 or newer<br>
From project directory run: npm install<br>
Then run: npm start

![ER Diagram](docs\er-diagram.png)

## List of Endpoints

| Method | Endpoint | curl example |
|--------|----------|--------------|
| GET    | /        | curl -i http://localhost:3000/ |
| GET    |/api/books| curl -i http://localhost:3000/api/books |
| GET    |/api/books/:id| curl -i http://localhost:3000/api/books/42dee999-3391-479d-af43-c5386e0d9a61 |
| POST   |/api/books| curl -i -X POST http://localhost:3000/api/books -H "Content-Type: application/json" -d '{"tittle": "Before the Coffee Gets Cold", "author": "Toshikazu Kawaguchi", "year": 2015}'|
| PUT    |/api/books/:id| curl -i -X PUT http://localhost:3000/api/books/92702543-eab5-4116-8363-f8d72dc628d9 -H "Content-Type: application/json" -d '{"tittle": "Before the Coffee Gets Cold", "author": "Toshikazu Kawaguchi", "year": 2015, "isRead": true}'|
| PATCH  |/api/books/:id| curl -i -X PATCH http://localhost:3000/api/books/2fb0354a-e31f-488b-82a2-1941484c69b5 -H "Content-Type: application/json" -d '{"year": 1990, "isRead": true}'|
| DELETE |/api/books/:id| curl -i -X DELETE http://localhost:3000/api/books/ea741ee9-137e-4672-a30e-7109187571a8 |
| GET | /api/books/:id/reviews | curl -i http://localhost:3000/api/books/42dee999-3391-479d-af43-c5386e0d9a61/reviews |
| POST | /api/books/:id/reviews | curl -i -X POST http://localhost:3000/api/books/42dee999-3391-479d-af43-c5386e0d9a61/reviews -H "Content-Type: application/json" -d '{"rating": 5, "comment": "Great book!"}' |
| DELETE | /api/books/:id/reviews/:relatedId | curl -i -X DELETE http://localhost:3000/api/books/42dee999-3391-479d-af43-c5386e0d9a61/reviews/ea741ee9-137e-4672-a30e-7109187571a8 |
| GET | /api/books/:id/details | curl -i http://localhost:3000/api/books/42dee999-3391-479d-af43-c5386e0d9a61/details |

## External API

Use openlibrary with https://openlibrary.org/search.json? <br>
Returning: First publish year, number of editions, cover image URL <br>
Errors: 404, 502(Bad Gateway), 504(Gateway Timeout)

## What changed 

Instead of json file, now store in database <br>
Now have related table reviews <br>
Added external api for our book details

