const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const { Book, validateCreateBook, validateUpdateBook } = require('../models/Book');
const { Author } = require('../models/Author');


/**
 * @desc Get all books
 * @route GET /api/books
 * @method GET 
 * @access Public
 */
router.get("/", asyncHandler(async (req, res) => {
    const bookList = await Book.find().populate("author", [
        "_id",
        "firstName",
        "lastName",
    ]);
    res.status(200).json(bookList);
}));

/**
 * @desc Get Book by ID
 * @route GET /api/books/:id
 * @method GET 
 * @access Public
 */
router.get("/:id", asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id).populate("author", [
        "firstName",
        "lastName",
    ]);
    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ message: "The book with the given ID was not found." });
    }
}));

/**
 * @desc Create new book
 * @route POST /api/books
 * @method POST 
 * @access Public
 */
router.post("/", asyncHandler(async (req, res) => {
    const { error } = validateCreateBook(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    let authorId = req.body.author;

    // Check if the author is NOT a valid ObjectId (meaning it's probably a name)
    if (!mongoose.Types.ObjectId.isValid(authorId)) {
        const nameParts = authorId.trim().split(/\s+/);
        const firstName = nameParts[0];
        const lastName = nameParts.slice(1).join(' ');

        // Try to find the author by name
        const author = await Author.findOne({
            $or: [
                { firstName: new RegExp('^' + firstName + '$', 'i'), lastName: new RegExp('^' + lastName + '$', 'i') },
                { firstName: new RegExp('^' + authorId + '$', 'i') },
                { lastName: new RegExp('^' + authorId + '$', 'i') }
            ]
        });

        if (!author) {
            return res.status(400).json({ message: `Author not found with the name: ${authorId}` });
        }
        authorId = author._id;
    }

    const book = new Book({
        title: req.body.title,
        author: authorId,
        description: req.body.description,
        price: req.body.price,
        cover: req.body.cover,
    });

    const result = await book.save();
    res.status(201).json(result);
}));

/**
 * @desc update a book
 * @route  PUT /api/books/:id
 * @method PUT 
 * @access Public
 */
router.put("/:id", asyncHandler(async (req, res) => {
    const { error } = validateUpdateBook(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }

    let authorId = req.body.author;

    if (authorId && !mongoose.Types.ObjectId.isValid(authorId)) {
        const nameParts = authorId.trim().split(/\s+/);
        const firstName = nameParts[0];
        const lastName = nameParts.slice(1).join(' ');

        const author = await Author.findOne({
            $or: [
                { firstName: new RegExp('^' + firstName + '$', 'i'), lastName: new RegExp('^' + lastName + '$', 'i') },
                { firstName: new RegExp('^' + authorId + '$', 'i') },
                { lastName: new RegExp('^' + authorId + '$', 'i') }
            ]
        });

        if (!author) {
            return res.status(400).json({ message: `Author not found with the name: ${authorId}` });
        }
        authorId = author._id;
    }

    const book = await Book.findByIdAndUpdate(req.params.id, {
        $set: {
            title: req.body.title,
            author: authorId,
            description: req.body.description,
            price: req.body.price,
            cover: req.body.cover,
        }
    }, { new: true, runValidators: true });

    if (book) {
        res.status(200).json(book);
    } else {
        res.status(404).json({ message: "Book not found" });
    }
}));

/**
 * @desc delete a book
 * @route  DELETE /api/books/:id
 * @method DELETE 
 * @access Public
 */
router.delete("/:id", asyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (book) {
        await Book.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Book deleted successfully" });
    } else {
        res.status(404).json({ message: "Book not found" });
    }
}));

module.exports = router;