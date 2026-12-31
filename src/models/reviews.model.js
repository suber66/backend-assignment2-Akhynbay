import pool from '../db.js';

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

export async function selectReviewsByBookId(bookId) {
    const query = `SELECT * FROM reviews WHERE book_id = $1`;
    const { rows } = await pool.query(query, [bookId]);
    return rows.map(mapReview);
}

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

export async function deleteReviewById(id) {
    const query = `DELETE FROM reviews WHERE review_id = $1 RETURNING *`;
    const { rows: review } = await pool.query(query, [id]);
    return mapReview(review[0]);
}
