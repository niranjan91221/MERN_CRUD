const express = require("express");
const {handleBookStoreController} = require("../controller/book.controller")

const router = express.Router();

// localhost:8000/book/addbook
router.post("/addbook", handleBookStoreController)

module.exports = router