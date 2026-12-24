export function logger(req, res, next) {
    const now = new Date().toISOString();
    const start = Date.now();
    const path = decodeURIComponent(req.originalUrl);
    const reqID = "a1b2c3d4";
    res.on('finish', () => {
        console.log(`[${now}] ${reqID} ${req.method} ${path} ${res.statusCode} - ${Date.now() - start}ms`);
    });
    next();
}