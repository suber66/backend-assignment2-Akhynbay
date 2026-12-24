export function pathNotFound(req, res, next) {
    res.status(404).json({error: {status: 404, message: "Path not found"}});
}