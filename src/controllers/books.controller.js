import { deleteBookById, insertBook, putBookById, selectAllBooks, selectBookById, updateBookById } from '../models/books.model.js';
import { fetchBookDetails } from '../services/openlibrary.service.js';

export async function getBooks(req, res) {
    const author = req.query.author;
    const books = await selectAllBooks(author);

    const size = books.length;
    if (size > 1) {
        return res.json({count: size, data: books});
    }
    res.json({data: books});
}

export async function getBookById(req, res) {
    const id = req.params.id;
    const book = await selectBookById(id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Book not found"}});
    }
    res.json({data: book});
}

//requiredValidate
export async function createBook(req, res) {
    const book = {title: req.body.title, author: req.body.author, year: req.body.year ?? undefined, isRead: req.body.isRead ?? undefined};
    const result = await insertBook(book);
    res.location(`/api/books/${result.id}`);
    res.status(201).json({data: result});
}

//requiredValidate
export async function replaceBook(req, res) {
    const book = await putBookById(req.body, req.params.id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Book not found"}});
    }
    res.json({data: book});
}

//optionalValidate
export async function updateBook(req, res) {
    const book = await updateBookById(req.body, req.params.id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Book not found"}});
    }
    res.json({data: book});
}

export async function deleteBook(req, res) {
    const id = req.params.id;
    const book = await deleteBookById(id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Book not found"}});
    }
    res.status(204).json({data: {}});
}

export async function getBookDetails(req, res) {
    const id = req.params.id;
    const book = await selectBookById(id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Book not found"}});
    }
    const fetch = await fetchBookDetails(book.title);
    if (!fetch.docs || fetch.docs.length === 0) {
        return res.status(404).json({error: {status: 404, message: "Details not found"}});
    }

    const details = {
        publishYear: fetch.docs[0].first_publish_year,
        numberOfEditions: fetch.docs[0].edition_count,
        coverImageURL: "https://covers.openlibrary.org/b/id/" + fetch.docs[0].cover_i + "-S.jpg",
    }
    res.json({data: details});
}