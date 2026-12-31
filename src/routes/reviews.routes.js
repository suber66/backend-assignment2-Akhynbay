import express from 'express';
import { createReview, deleteReview, getReviews } from '../controllers/reviews.controller.js';
import { validateReview, validateUUID } from '../middleware/validate.js';
import { methodNotAllowed } from '../middleware/notAllowed.js';

const reviewRouter = express.Router({ mergeParams: true });

reviewRouter.use(validateUUID('id'));

reviewRouter.route('/')
    .get(getReviews)
    .post(validateReview, createReview)
    .all(methodNotAllowed(['GET', 'POST']));

reviewRouter.route('/:relatedId')
    .delete(validateUUID('relatedId'),  deleteReview)
    .all(methodNotAllowed(['DELETE']));

export default reviewRouter;