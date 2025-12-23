const express = require("express");
const authUser = require("../middleware/userMiddleware");


const router = express.Router();

// Require Controllers

const { getBooks, getBook, createBook, deleteBook, updateBook } = require("../controllers/bookController");


// Get records

router.get("/", getBooks);

// Get single book by ID

router.get("/:id", getBook);


router.use(authUser);

// Create books
router.post("/", createBook);

// Delete books
router.delete("/:id", deleteBook);

// Update book
router.put("/:id", updateBook);



module.exports = router;