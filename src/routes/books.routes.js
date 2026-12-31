import express from 'express';
import { createBook, createReview, deleteBook, deleteReview, getBookById, getBooks, getReviews, replaceBook, updateBook } from '../controllers/books.controllers.js';
import { optionalValidate, requiredValidate, validateBookId } from '../middleware/validate.js';
import { methodNotAllowed } from '../middleware/notAllowed.js';

const bookRouter = express.Router();

bookRouter.route('/')
    .get(getBooks)
    .post(requiredValidate, createBook)
    .all(methodNotAllowed(['GET', 'POST']));

bookRouter.route('/:id')
    .get(validateBookId, getBookById)
    .put(validateBookId, requiredValidate, replaceBook)
    .patch(validateBookId, optionalValidate, updateBook)
    .delete(validateBookId, deleteBook)
    .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

bookRouter.route('/:id/reviews')
    .get(validateBookId, getReviews)
    .post(validateBookId, createReview)
    .all(methodNotAllowed(['GET', 'POST']));

bookRouter.route('/:id/reviews/:relatedId')
    .delete(validateBookId, deleteReview)
    .all(methodNotAllowed(['DELETE']));

export default bookRouter;