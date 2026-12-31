import express from 'express';
import { createBook, deleteBook, getBookById, getBookDetails, getBooks, replaceBook, updateBook } from '../controllers/books.controller.js';
import { optionalValidate, requiredValidate, validateUUID } from '../middleware/validate.js';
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

bookRouter.route('/:id/details')
    .get(getBookDetails)
    .all(methodNotAllowed(['GET']));

export default bookRouter;