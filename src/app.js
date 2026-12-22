import express from 'express';

const app = express();

app.use(express.json());

app.get('/',(req,res) => {
    res.json({example: "Some example text"});
})

export default app;