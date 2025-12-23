const Book = require("../models/bookModel");
const mongoose = require("mongoose");

// Get Data

const getBooks = async (req, res) => {
    try {
        const bookData = await Book.find().sort({ createdAt: -1 });
        res.status(200).json(bookData);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Get Data by ID

const getBook = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({ error: "Book not found" });
        }
        const bookData = await Book.findById({ _id: id });
        if (!bookData) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.status(200).json(bookData);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Create Book
const createBook = async (req, res) => {
    try {

        const { title, author, genre, price } = req.body;

        if (!title || !author || !genre || price <= 0) {
            return res.status(400).json({ error: "Invalid book data" });
        }

        const newBook = new Book(req.body);
        const book = await newBook.save();
        res.status(201).json(book);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}


// Delete Book

const deleteBook = async (req, res) => {
    try {
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({ error: "Book not found" });
        }

        const bookData = await Book.findByIdAndDelete({ _id: id });
        if (!bookData) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.status(200).json(bookData);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}


// Update Book

const updateBook = async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(404).json({ error: "Book not found" });
        }

        const bookData = await Book.findByIdAndUpdate({ _id: id }, req.body, { new: true });
        if (!bookData) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.status(200).json(bookData);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}


module.exports = { getBooks, getBook, createBook, updateBook, deleteBook };