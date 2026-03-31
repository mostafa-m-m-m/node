const jwt = require("jsonwebtoken");


// verify token middleware
function verifyToken(req, res, next) {
    const token = req.headers.token;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
            req.user = decoded;
            next();
        } catch (error) {
            res.status(401).json({ message: "invalid token" });
        }
    } else {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

//verify token and authorize user
function verifyTokenAndAuthorize(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.id === req.params.id || req.user.isAdmin) {
            next();
        } else {
            return res.status(403).json({ message: "you are not allowed" });
        }
    });
}
// verify token and admin
function verifyTokenAndAdmin(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.isAdmin) {
            next();
        } else {
            return res.status(403).json({ message: "you are not allowed, only admin" });
        }
    });
}

module.exports = {
    verifyToken,
    verifyTokenAndAuthorize,
    verifyTokenAndAdmin
};