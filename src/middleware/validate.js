export function requiredValidate(req, res, next) {
    const {title, author, year, isRead} = req.body;
    const errs = [];
    const curr_year = new Date().getFullYear();
    if (typeof title != "string" || title.trim() == "") {
        errs.push("tittle must be a non empty string");
    }
    if (typeof author != "string" || author.trim() == "") {
        errs.push("author must be a non empty string");
    }
    if (year !== undefined) {
        if (typeof year != "number" || year < 1450 || year > curr_year) {
            errs.push(`year must be a number between 1450 and ${curr_year}`);
        }
    }
    if (isRead !== undefined) {
        if (typeof isRead != "boolean") {
            errs.push("isRead must be a boolean");
        }
    }
    if (errs.length > 0) {
        return res.status(400).json({error: {status: 400, message: "Validation failed", details: errs}});
    }
    next();
}

export function optionalValidate(req, res, next) {
    const {title, author, year, isRead} = req.body
    const errs = [];
    const curr_year = new Date().getFullYear();
    if (title !== undefined) {
        if (typeof title != "string" || title.trim() == "") {
            errs.push("tittle must be a non empty string");
        }
    }
    if (author !== undefined) {
        if (typeof author != "string" || author.trim() == "") {
            errs.push("author must be a non empty string");
        }
    }
    if (year !== undefined) {
        if (typeof year != "number" || year < 1450 || year > curr_year) {
            errs.push(`year must be a number between 1450 and ${curr_year}`);
        }
    }
    if (isRead !== undefined) {
        if (typeof isRead != "boolean") {
            errs.push("isRead must be a boolean");
        }
    }
    if (errs.length > 0) {
        return res.status(400).json({error: {status: 400, message: "Validation failed", details: errs}});
    }
    next();
}

export function validateReview(req, res, next) {
    const {rating, comment} = req.body;
    const errs = [];
    if (typeof rating != "number" || rating < 1 || rating > 5) {
        errs.push("rating must be a number between 1 and 5");
    }
    if (comment !== undefined) {
        if (typeof comment != "string") {
            errs.push("comment must be a string")
        }
    }
    if (errs.length > 0) {
        return res.status(400).json({error: {status: 400, message: "Validation failed", details: errs}});
    }
    next();
}

export const validateUUID = (paramName) => (req, res, next) => {
    const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!UUID_REGEX.test(req.params[paramName])) {
        return res.status(404).json({error: {status: 404, message: "Not found"}});
    }
    next();
}