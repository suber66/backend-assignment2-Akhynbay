import express from 'express';
import bookRouter from './routes/books.routes.js';

const app = express();

app.use(express.json());
app.use('/api/books', bookRouter);
app.get('/',(req,res) => {
    res.json({example: "Some example text"});
})

export default app;