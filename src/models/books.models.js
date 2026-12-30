import fs from 'node:fs/promises';
import path from 'node:path';
import pool from '../db.js';

const FILE_PATH = path.resolve('data', 'books.json');

export async function readFile() {
    try {
        const content = await fs.readFile(FILE_PATH, 'utf-8');
        return JSON.parse(content);
    } catch(err) {
        if (err.code == 'ENOENT') {
            await writeFile([]);
            return [];
        }
        throw err;
    }
}

export async function writeFile(content) {
    await fs.mkdir(path.dirname(FILE_PATH), {recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(content, null, 2), 'utf-8');
}
// SELECT all books with join (with filtering as author)


// SELECT certain book with join


// INSERT new book


// UPDATE book


// DELETE book


// SELECT reviews of certain book


// INSERT new review


// DELETE review

export async function selectAllBooks() {
    const query = 'SELECT * FROM books';
    const  { rows } = await pool.query(query);
    return rows;
}

export async function selectBooksById(id) {
    const query = 'SELECT * FROM books WHERE id = $1';
    const { rows } = await pool.query(query, [id]);
    return rows[0] || null;
}