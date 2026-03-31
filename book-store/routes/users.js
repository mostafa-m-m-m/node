const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");

const { User, validateUpdateUser } = require("../models/User");
const { verifyTokenAndAuthorize, verifyTokenAndAdmin } = require("../middlewares/verifyToken");
/**
 * @desc Update   user
* @route GET /api/users/:id
 * @method GET 
 * @access privet
 */
router.put("/:id", verifyTokenAndAuthorize, asyncHandler(async (req, res) => {

    const { error } = validateUpdateUser(req.body);
    if (error) {
        return res.status(400).json({ message: error.details[0].message });
    }
    console.log(req.headers)
    if (req.body.password) {
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(req.body.password, salt);
    }
    const updatedUser = await User.findByIdAndUpdate(req.params.id, {
        $set: {
            email: req.body.email,
            username: req.body.username,
            password: req.body.password,
        }
    }, { new: true, runValidators: true }).select("-password");
    if (updatedUser) {
        res.status(200).json(updatedUser);
    } else {
        res.status(404).json({ message: "User not found" });
    }
}));

/**
 *  @desc Get All Users
 * @route GET /api/users
 * @method GET 
 * @access Private (Admin)
 */
router.get("/", verifyTokenAndAdmin, asyncHandler(async (req, res) => {
    const users = await User.find().select("-password");
    res.status(200).json(users);
}));

/**
 *  @desc Get user by ID
 * @route GET /api/users/:id
 * @method GET 
 * @access Private (Only Admin & User himself)
 */
router.get("/:id", verifyTokenAndAuthorize, asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select("-password");
    if (user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({ message: "User not found" });
    }
}));
/**
 *  @desc delete user 
 * @route /api/users/:id
 * @method DELETE 
 * @access Private (Only Admin & User himself)
 */
router.delete("/:id", verifyTokenAndAuthorize, asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select("-password");
    if (user) {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "User deleted successfully" });
    } else {
        res.status(404).json({ message: "User not found" });
    }
}));

module.exports = router;
