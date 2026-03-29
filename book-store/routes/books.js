const express =  require('express');
const router = express.Router();

const Joi = require('joi');



const books = [
    {
        id: 1,
        title: "Black Swan",
        author: "Nasim Taleb",
        description:"About Black Swan events, which are rare and unpredictable events that have a significant impact on society and the world. The book explores the concept of Black Swan events and how they can be managed and mitigated.",
        price :10,
        cover:"soft cover"
    },
    {
        id: 2,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        description:"A book about money and how to manage it effectively. It is a classic book that has been written by one of the most influential people in the history of the world.",
        price:12,
        cover:"hard cover"
    },
    {
        id: 3,
        title: "The Alchemist",
        author: "Paulo Coelho",
        description:"A novel about a young shepherd named Santiago who embarks on a journey to find his personal legend and fulfill his dreams. Along the way, he meets various characters who help him understand the importance of following his heart and listening to the omens of the universe.",
        price:15,
        cover:"soft cover"
    }
];  

/**
 * @desc Get all books
 * @route GET /api/books
 * @method GET 
 * @access Public
 */

router.get("/", (req, res) => {
    res.status(200).json(books);
})
/**
 * @desc Get Book by ID
 * @route GET /api/books/:id
 * @method GET 
 * @access Public
 */
router.get("/:id", (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));

    if(book){
res.status(200).send(book);
    }else{
res.status(404).send("The book with the given ID was not found.");
    } 
    
    if (!book) 
    res.send(book);
});
/**
 * @desc Create new book
 * @route GET /api/books
 * @method POST 
 * @access Public
 */
router.post("/", (req, res) => {
 const result = validateCreateBook(req.body);
    if (result.error) {
        res.status(400).send(result.error.details[0].message);
        return;
    }
    const book = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        description: req.body.description,
        price: req.body.price,
        cover: req.body.cover
    };
    books.push(book);
    res.status(201).json(book);
});

/**
 * @desc update a book
 * @route  /api/books/:id
 * @method PUT 
 * @access Public
 */
router.put("/:id", (req, res) => { 
 const result = validateUpdateBook(req.body);
    if (result.error) {
        return res.status(400).json(result.error.details[0].message);
    }
    const book = books.find(book => book.id === parseInt(req.params.id));
    if(book){
        res.status(200).json({message:"Book updated successfully",});
    }else{
        res.status(404).json({message:"Book not found"});
    }
});

/**
 * @desc delete a book
 * @route  /api/books/:id
 * @method PUT 
 * @access Public
 */

router.delete("/:id", (req, res) => {
    const book = books.find(book => book.id === parseInt(req.params.id));
    if(book){
        const index = books.indexOf(book);
        books.splice(index, 1);
        res.status(200).json({message:"Book deleted successfully",});
    }else{
        res.status(404).json({message:"Book not found"});
    }
});
// create new book validation function
function validateCreateBook(obj) {
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(200).required(),
        author: Joi.string().trim().min(3).max(200).required(),
        description: Joi.string().min(3).max(2000).required(),
        price: Joi.number().min(0).required(),
        cover: Joi.string().trim().required()
    }); 
    return schema.validate(obj);
}
// update book validation function

function validateUpdateBook(obj) {
    const schema = Joi.object({
        title: Joi.string().trim().min(3).max(200),
        author: Joi.string().trim().min(3).max(200),
        description: Joi.string().min(3).max(500),
        price: Joi.number().min(0),
        cover: Joi.string().trim()
    }); 
    return schema.validate(obj);
}
module.exports = router;