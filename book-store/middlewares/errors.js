const notFound = (req, res, next) => {
    const error = new Error(`Not Found ${req.originalUrl}`);
    error.status = 404;
    next(error);
}

const errorHandler = (err, req, res, next) => {
    console.log(err);
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : {}
    });
    next();
}


module.exports = { notFound, errorHandler };