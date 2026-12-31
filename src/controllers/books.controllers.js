import {deleteBookById, deleteReviewById, insertBook, insertReview, putBookById, readFile, selectAllBooks, selectBookById, selectReviewsByBookId, updateBookById, writeFile} from '../models/books.models.js';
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

//GET /api/books/:id/reviews list all related reviews
export async function getReviews(req, res) {
    const bookId = req.params.id;
    const reviews = await selectReviewsByBookId(bookId);
    const size = reviews.length;
    if (!reviews || size === 0) {
        return res.status(404).json({error: {status: 404, message: "Reviews not found"}});
    }

    if (size > 1) {
        return res.json({count: size, data: reviews});
    }
    res.json({data: reviews});
}

//POST /api/books/:id/reviews create new review
export async function createReview(req, res) {
    const review = { bookId: req.params.id, rating: req.body.rating, comment: req.body.comment ?? undefined};
    const result = await insertReview(review);
    res.location(`/api/books/:id/reviews/${result.reviewId}`);
    res.status(201).json({data: result});
}

//DELETE /api/books/:id/reviews/:relatedId delete review
export async function deleteReview(req, res) {
    const id = req.params.id;
    const relatedId = req.params.relatedId;
    const review = await deleteReviewById(relatedId);
    if (!review) {
        return res.status(404).json({error: {status: 404, message: "Reviews not found"}});
    }
    res.status(204).json({data: {}});
}

//GET /api/books/:id/details
//Returns: First publish year (docs.first_publish_year), number of editions, cover image URL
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