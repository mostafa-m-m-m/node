const mongoose = require('mongoose');
const Joi = require('joi');


// Book Schema
const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 250
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author',
        required: true,

    },
    description: {
        type: String,
        required: true,
        trim: true,

    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    cover: {
        type: String,
        required: true,
    }
}, { timestamps: true });

const Book = mongoose.model('Book', BookSchema);
// create new book validation function
function validateCreateBook(obj) {
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(250).required(),
        author: Joi.string().required().messages({
            "string.empty": "Author field cannot be empty"
        }),
        description: Joi.string().min(5).required(),
        price: Joi.number().min(0).required(),
        cover: Joi.string().trim().required()
    });
    return schema.validate(obj);
}
// update book validation function

function validateUpdateBook(obj) {
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(250),
        author: Joi.string(),
        description: Joi.string().min(5),
        price: Joi.number().min(0),
        cover: Joi.string().trim()
    });
    return schema.validate(obj);
}
module.exports = {
    Book,
    validateCreateBook,
    validateUpdateBook
}
