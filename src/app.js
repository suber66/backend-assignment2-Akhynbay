import express from 'express';
import bookRouter from './routes/books.routes.js';
import { methodNotAllowed } from './middleware/notAllowed.js';
import { logger } from './middleware/logger.js';
import { requestId } from './middleware/requestId.js';
import { pathNotFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import reviewRouter from './routes/reviews.routes.js';

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());
app.use('/api/books', bookRouter);
app.use('/api/books/:id/reviews', reviewRouter);
app.route('/')
    .get((req,res) => {
    res.json({"name": "Akhynbay Dias","group": "SE-2533","variant": 1,"resource": "books","endpoints": [{"method": "GET", "path": "/"},{"method": "GET", "path": "/api/books"},{"method": "GET", "path": "/api/books/:id"},{"method": "POST", "path": "/api/books"},{"method": "PUT", "path": "/api/books/:id"},{"method": "PATCH", "path": "/api/books/:id"},{"method": "DELETE", "path": "/api/books/:id"}]});
    })
    .all(methodNotAllowed(['GET']));
app.use(pathNotFound);
app.use(errorHandler);
export default app;