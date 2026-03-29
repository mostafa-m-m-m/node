const  express = require("express");
const router = express.Router();

const Joi = require('joi');

const authors = [
    {
        id: 1,
        firstName:"Nasim",
        lastname:"Taleb",
        nationallity:"Lebanese-American",
        image:'https://upload.wikimedia.org/wikipedia/en/8/8b/Nassim_Taleb.jpg'
    },
    {
        id: 2,
        firstName:"Robert",
        lastname:"Kiyosaki",
        nationallity:"American",
        image:'https://upload.wikimedia.org/wikipedia/en/5/5e/Robert_Kiyosaki.jpg'
    },
    {
        id: 3,
        firstName:"Paulo",
        lastname:"Coelho",
        nationallity:"Brazilian",
        image:'https://upload.wikimedia.org/wikipedia/en/4/4f/Paulo_Coelho.jpg'
    }
   
];

    /**
     * @desc Get all authors
     * @route GET /api/authors
     * @method GET 
     * @access Public
     */

    router.get("/", (req, res) => {
        res.status(200).json(authors);
    })
    /**
     * @desc Get author by ID
     * @route GET /api/authors/:id
     * @method GET 
     * @access Public
     */
    router.get("/:id", (req, res) => {
        const author = authors.find(b => b.id === parseInt(req.params.id));

        if(author){
            res.status(200).send(author);
                }else{
            res.status(404).send("The author with the given ID was not found.");
        } 
        
        if (author) 
        res.send(author);
    });
    /**
     * @desc Create new author
     * @route GET /api/authors
     * @method POST 
     * @access Public
     */
    router.post("/", (req, res) => {
    const result = validateCreateAuthor(req.body);
        if (result.error) {
            res.status(400).send(result.error.details[0].message);
            return;
        }
        const author = {
          id: authors.length + 1,
        firstName:req.body.firstName,
        lastname:req.body.lastname,
        nationallity:req.body.nationallity,
        image:req.body.image
        };
        authors.push(author);
        res.status(201).json(author);
    });

    /**
     * @desc update a author
     * @route  /api/authors/:id
     * @method PUT 
     * @access Public
     */
    router.put("/:id", (req, res) => { 
    const result = validateUpdateAuthor(req.body);
        if (result.error) {
            return res.status(400).json(result.error.details[0].message);
        }
        const author = authors.find(a => a.id === parseInt(req.params.id));
        if(author){
            res.status(200).json({message:"Author updated successfully",});
        }else{
            res.status(404).json({message:"Author not found"});
        }
    });

/**
 * @desc delete a author
 * @route  /api/authors/:id
 * @method PUT 
 * @access Public
 */

router.delete("/:id", (req, res) => {
    const author = authors.find(b => b.id === parseInt(req.params.id));
    if(author){
        const index = authors.indexOf(author);
        authors.splice(index, 1);
        res.status(200).json({message:"author deleted successfully",});
    }else{
        res.status(404).json({message:"author not found"});
    }
});

// create new author validation function
function validateCreateAuthor(obj) {
    const schema = Joi.object({
        firstName: Joi.string().trim().min(3).max(200).required(),
        lastname: Joi.string().trim().min(3).max(200).required(),
        nationallity: Joi.string().trim().min(3).max(200).required(),
        image: Joi.string().trim().required()
    }); 
    return schema.validate(obj);
}
// update Author validation function

function validateUpdateAuthor(obj) {
    const schema = Joi.object({
        firstName: Joi.string().trim().min(3).max(200),
        lastname: Joi.string().trim().min(3).max(200),
        nationallity: Joi.string().trim().min(3).max(200),
        image: Joi.string().trim()
    }); 
    return schema.validate(obj);
}

module.exports = router;
