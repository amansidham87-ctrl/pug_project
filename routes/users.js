const express = require("express");
const path = require("path");
const rootDir = require("../util/path");

const bookData = require("./courses");

const router = express.Router();


router.get("/", (req, res) => {
  console.log({ bookTitle: bookData.courses });
  const bookTitle = bookData.courses;
  res.render("users", { bookDetails: bookTitle, author: "Ramni" });
});

// POST /users/add → handle new user submission
router.post("/add", (req, res) => {
  console.log("New User Added:", req.body.username);
  res.redirect("/users");
});

module.exports = router;