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

function mapBook(book, reviews = null) {
    if (!book) {
        return null;
    }
    if (!reviews) {
        return {
            id: book.book_id,
            createdAt: book.created_at,
            updatedAt: book.updated_at,
            title: book.title,
            author: book.author,
            year: book.year,
            isRead: book.is_read,
            reviews: [],
        }
    }
    return {
        id: book.book_id,
        createdAt: book.created_at,
        updatedAt: book.updated_at,
        title: book.title,
        author: book.author,
        year: book.year,
        isRead: book.is_read,
        reviews: reviews.map(mapReview),
    };
}

function mapReview(review) {
    if (!review) {
        return null;
    }
    return {
        id: review.review_id,
        rating: review.rating,
        comment: review.comment,
    }
}

// SELECT all books with join (with filtering as author)
export async function selectAllBooks(author) {
    const values = [];
    let where = '';

    if (author) {
        values.push(`%${author}%`);
        where = `WHERE author ILIKE $1`;
    }

    const bookQuery = `SELECT * FROM books ${where}`;
    const reviewQuery = `SELECT * FROM reviews WHERE book_id = $1`;
    const { rows: books } = await pool.query(bookQuery, values);
    const rows = [];
    for (const book of books) {
        let { rows: reviews } = await pool.query(reviewQuery, [book.book_id]);
        rows.push(mapBook(book, reviews));
    }
    return rows;
}

// SELECT certain book with join
export async function selectBookById(id) {
    const bookQuery = `SELECT * FROM books WHERE book_id = $1`;
    const reviewQuery = `SELECT * FROM reviews WHERE book_id = $1`;
    const { rows: book } = await pool.query(bookQuery, [id]);
    const { rows: reviews } = await pool.query(reviewQuery, [id]);
    return mapBook(book[0], reviews) || null;
}

// INSERT new book
export async function insertBook(book) {
    const columnMap = {
        title: 'title',
        author: 'author',
        year: 'year',
        isRead: 'is_read',
    };

    const columns = [];
    const placeholders = [];
    const values = [];

    for (const [key, col] of Object.entries(columnMap)) {
        if (book[key] !== undefined) {
            columns.push(col);
            values.push(book[key]);
            placeholders.push(`$${values.length}`);
        }
    }

    const query = `INSERT INTO books (${columns.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`;
    const { rows } = await pool.query(query, values);
    return mapBook(rows[0]);
}

// PUT book
export async function putBookById(body, id) {
    const query = `UPDATE books SET title = $1, author = $2, year = $3, is_read = $4, updated_at = NOW() WHERE book_id = $5 RETURNING *`;
    const reviewQuery = `SELECT * FROM reviews WHERE book_id = $1`;
    const values = [body.title ?? null, body.author ?? null, body.year ?? null, body.isRead ?? null, id];
    const { rows: book } = await pool.query(query, values);
    const { rows: reviews } = await pool.query(reviewQuery, [id]);
    return mapBook(book[0], []);
}

// UPDATE book
export async function updateBookById(body, id) {
    const query = `UPDATE books SET title = COALESCE($1, title), author = COALESCE($2, author), year = COALESCE($3, year), is_read = COALESCE($4, is_read), updated_at = NOW() WHERE book_id = $5 RETURNING *`;
    const reviewQuery = `SELECT * FROM reviews WHERE book_id = $1`;
    const values = [body.title ?? null, body.author ?? null, body.year ?? null, body.isRead ?? null, id];
    const { rows: book } = await pool.query(query, values);
    const { rows: reviews } = await pool.query(reviewQuery, [id]);
    return mapBook(book[0], reviews);
}

// DELETE book
export async function deleteBookById(id) {
    const query = `DELETE FROM books WHERE book_id = $1 RETURNING *`;
    const { rows: book } = await pool.query(query, [id]);
    return mapBook(book[0]);
}

// SELECT reviews of certain book
export async function selectReviewsByBookId(bookId) {
    const query = `SELECT * FROM reviews WHERE book_id = $1`;
    const { rows } = await pool.query(query, [bookId]);
    return rows.map(mapReview);
}

// INSERT new review
export async function insertReview(review) {
    const columnMap = {
        bookId: 'book_id',
        rating: 'rating',
        comment: 'comment',
    };

    const columns = [];
    const placeholders = [];
    const values = [];

    for (const [key, col] of Object.entries(columnMap)) {
        if (review[key] !== undefined) {
            columns.push(col);
            values.push(review[key]);
            placeholders.push(`$${values.length}`);
        }
    }

    const query = `INSERT INTO reviews (${columns.join(', ')}) VALUES (${placeholders.join(', ')}) RETURNING *`;
    const { rows } = await pool.query(query, values);
    return mapReview(rows[0]);
}

// DELETE review
export async function deleteReviewById(id) {
    const query = `DELETE FROM reviews WHERE review_id = $1 RETURNING *`;
    const { rows: review } = await pool.query(query, [id]);
    return mapReview(review[0]);
}
