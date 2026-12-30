import app from './app.js';
import pool from './db.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})

async function testConnection() {
  try {
    const { rows } = await pool.query('SELECT * FROM "Assignment3".books');
    return rows;
  } catch (err) {
    console.error('Database connection error:', err.stack);
  }
}

console.log(await testConnection());