import express from 'express';
import { createBook, createReview, deleteBook, deleteReview, getBookById, getBooks, getReviews, replaceBook, updateBook } from '../controllers/books.controllers.js';
import { optionalValidate, requiredValidate } from '../middleware/validate.js';
import { methodNotAllowed } from '../middleware/notAllowed.js';

const bookRouter = express.Router();

bookRouter.route('/')
    .get(getBooks)
    .post(requiredValidate, createBook)
    .all(methodNotAllowed(['GET', 'POST']));

bookRouter.route('/:id')
    .get(getBookById)
    .put(requiredValidate, replaceBook)
    .patch(optionalValidate, updateBook)
    .delete(deleteBook)
    .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

bookRouter.route('/:id/reviews')
    .get(getReviews)
    .post(createReview)
    .all(methodNotAllowed(['GET', 'POST']));

bookRouter.route('/:id/reviews/:relatedId')
    .delete(deleteReview)
    .all(methodNotAllowed(['DELETE']));

export default bookRouter;