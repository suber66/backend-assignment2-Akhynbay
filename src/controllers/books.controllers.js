import {readFile, writeFile} from '../models/books.models.js';

export async function getBooks(req, res) {
    let books = await readFile();
    const author = req.query.author;
    if (author != null) {
        books = books.filter((obj) => obj.author.toLowerCase() === author.toLowerCase());
    }
    const size = books.length;
    if (size > 1) {
        return res.json({count: size, data: books});
    }
    res.json({data: books});
}

export async function getBookById(req, res) {
    const books = await readFile();
    const id = req.params.id;
    const book = books.find((obj) => obj.id === id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Book not found"}});
    }
    res.json({data: book});
}

//requiredValidate
export async function createBook(req, res) {
    const now = new Date().toISOString();
    const bookId = crypto.randomUUID();
    const book = {id: bookId, createdAt: now, updatedAt: now, title: req.body.title, author: req.body.author, year: req.body.year ?? null, isRead: req.body.isRead ?? false};
    const books = await readFile();
    books.push(book);
    await writeFile(books);
    res.location(`/api/books/${bookId}`);
    res.status(201).json({data: book});
}

//requiredValidate
export async function replaceBook(req, res) {
    const now = new Date().toISOString();
    const books = await readFile();
    const id = req.params.id;
    const newBooks = books.filter((obj) => obj.id !== id);
    const book = {id: id, createdAt: now, updatedAt: now, title: req.body.title, author: req.body.author, year: req.body.year ?? null, isRead: req.body.isRead ?? false};
    newBooks.push(book);
    await writeFile(newBooks);
    res.json({data: book});
}

//optionalValidate
export async function updateBook(req, res) {
    const now = new Date().toISOString();
    const books = await readFile();
    const id = req.params.id;
    const book = books.find((obj) => obj.id === id);
    Object.assign(book, req.body, {updatedAt: now});
    await writeFile(books);
    res.json({data: book});
}

export async function deleteBook(req, res) {
    const books = await readFile();
    const id = req.params.id;
    const newBooks = books.filter((obj) => obj.id !== id);
    await writeFile(newBooks);
    res.status(204).json({data: {}});
}

//GET /api/books/:id/reviews list all related reviews

//POST /api/books/:id/reviews create new review

//DELETE /api/books/:id/reviews/:relatedId delete review

//GET or POST external API