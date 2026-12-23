import express from 'express';
import { createBook, deleteBook, getBookById, getBooks, replaceBook, updateBook } from '../controllers/books.controllers.js';
import { optionalValidate, requiredValidate } from '../middleware/validate.js';

const bookRouter = express.Router();

bookRouter.get('/', getBooks);
bookRouter.post('/', requiredValidate, createBook);
bookRouter.get('/:id',getBookById);
bookRouter.put('/:id', requiredValidate, replaceBook);
bookRouter.patch('/:id', optionalValidate, updateBook);
bookRouter.delete('/:id', deleteBook);

export default bookRouter;