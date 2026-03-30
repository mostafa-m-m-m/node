const logger = (req, res, next) => {
    console.log(`logging ${req.method} ${req.url} ${req.originalUrl} ${req.protocol}`);
    next();
}

module.exports = logger;