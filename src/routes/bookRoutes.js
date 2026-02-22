const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

const router = express.Router();

// Public Routes
router.get("/", getBooks);
router.get("/:id", getBookById);

// Private Routes (JWT Required)
router.post("/", protect, createBook);
router.put("/:id", protect, updateBook);
router.delete("/:id", protect, deleteBook);

module.exports = router;
