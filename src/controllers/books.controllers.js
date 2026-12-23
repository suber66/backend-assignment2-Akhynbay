import {readFile, writeFile} from '../models/books.models.js';

export async function getBooks(req, res) {
    const books = await readFile();
    res.json(books);
}