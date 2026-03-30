const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const { Author, validateCreateAuthor, validateUpdateAuthor } = require("../models/Author");


/**
 * @desc Get all authors
 * @route GET /api/authors
 * @method GET 
 * @access Public
 */
router.get("/", asyncHandler(async (req, res) => {
    const authorList = await Author.find();
    res.status(200).json(authorList);
}));


/**
 * @desc Get author by ID
 * @route GET /api/authors/:id
 * @method GET 
 * @access Public
 */
router.get("/:id", asyncHandler(async (req, res) => {
    const author = await Author.findById(req.params.id);
    if (author) {
        res.status(200).send(author);
    } else {
        res.status(404).send("The author with the given ID was not found.");
    }
}));

/**
 * @desc Create new author
 * @route POST /api/authors
 * @method POST 
 * @access Public
 */
router.post("/", asyncHandler(async (req, res) => {
    const { error } = validateCreateAuthor(req.body);
    if (error) {
        return res.status(400).send(error.details[0].message);
    }
    const author = new Author({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        nationality: req.body.nationality,
        image: req.body.image
    });
    const result = await author.save();
    res.status(201).json(result);
}));

/**
 * @desc update a author
 * @route  PUT /api/authors/:id
 * @method PUT 
 * @access Public
 */
router.put("/:id", asyncHandler(async (req, res) => {
    const { error } = validateUpdateAuthor(req.body);
    if (error) {
        return res.status(400).json(error.details[0].message);
    }
    const author = await Author.findByIdAndUpdate(req.params.id, {
        $set: {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            nationality: req.body.nationality,
            image: req.body.image
        }
    }, { new: true, runValidators: true });

    if (author) {
        res.status(200).json(author);
    } else {
        res.status(404).json({ message: "Author not found" });
    }
}));

/**
 * @desc delete a author
 * @route  DELETE /api/authors/:id
 * @method DELETE 
 * @access Public
 */
router.delete("/:id", asyncHandler(async (req, res) => {
    const author = await Author.findById(req.params.id);
    if (author) {
        await Author.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Author deleted successfully" });
    } else {
        res.status(404).json({ message: "Author not found" });
    }
}));



module.exports = router;
