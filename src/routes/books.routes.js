import express from 'express';
import { createBook, deleteBook, getBookById, getBooks, replaceBook, updateBook } from '../controllers/books.controllers.js';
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

export default bookRouter;