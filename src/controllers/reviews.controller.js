import { selectBookById } from '../models/books.model.js';
import {deleteReviewById, insertReview, selectReviewsByBookId } from '../models/reviews.model.js';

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

export async function createReview(req, res) {
    const book = await selectBookById(req.params.id);
    if (!book) {
        return res.status(404).json({error: {status: 404, message: "Parent not found"}});
    }
    const review = { bookId: req.params.id, rating: req.body.rating, comment: req.body.comment ?? undefined};
    const result = await insertReview(review);
    res.location(`/api/books/:id/reviews/${result.reviewId}`);
    res.status(201).json({data: result});
}

export async function deleteReview(req, res) {
    const id = req.params.id;
    const relatedId = req.params.relatedId;
    const review = await deleteReviewById(relatedId);
    if (!review) {
        return res.status(404).json({error: {status: 404, message: "Reviews not found"}});
    }
    res.status(204).json({data: {}});
}