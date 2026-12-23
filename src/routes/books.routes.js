import express from 'express';

const bookRouter = express.Router();

bookRouter.post('/',(req,res) => {
    res.json(req.body);
})

export default bookRouter;