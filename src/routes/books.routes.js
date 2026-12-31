import express from 'express';
import { createBook, createReview, deleteBook, deleteReview, getBookById, getBookDetails, getBooks, getReviews, replaceBook, updateBook } from '../controllers/books.controllers.js';
import { optionalValidate, requiredValidate, validateReview, validateUUID } from '../middleware/validate.js';
import { methodNotAllowed } from '../middleware/notAllowed.js';

const bookRouter = express.Router();

bookRouter.route('/')
    .get(getBooks)
    .post(requiredValidate, createBook)
    .all(methodNotAllowed(['GET', 'POST']));

bookRouter.route('/:id')
    .get(validateUUID('id'), getBookById)
    .put(validateUUID('id'), requiredValidate, replaceBook)
    .patch(validateUUID('id'), optionalValidate, updateBook)
    .delete(validateUUID('id'), deleteBook)
    .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

bookRouter.route('/:id/reviews')
    .get(validateUUID('id'), getReviews)
    .post(validateUUID('id'), validateReview, createReview)
    .all(methodNotAllowed(['GET', 'POST']));

bookRouter.route('/:id/reviews/:relatedId')
    .delete(validateUUID('id'), validateUUID('relatedId'),  deleteReview)
    .all(methodNotAllowed(['DELETE']));

bookRouter.route('/:id/details')
    .get(getBookDetails);

export default bookRouter;