export function errorHandler(err, req, res, next) {
    console.log(`${req.id} Error: `, err.stack || err);

    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof SyntaxError && err.status == 400) {
        return res.status(400).json({error: {status: 400, message: "Invalid JSON in request body"}});
    }

    if (err.name == "TimeoutError") {
        return res.status(504).json({error: {status: 504, message: "Request timeout", requestId: req.id}});
    }

    if (err.status === 502) {
        return res.status(502).json({error: {status: 502, message: "Bad Gateway", requestId: req.id}});
    }

    res.status(500).json({error: {status: 500, message: "Internal server error", requestId: req.id}});
}