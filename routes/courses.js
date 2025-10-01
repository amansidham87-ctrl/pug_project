const express = require("express");
const path = require("path");
const rootDir = require("../util/path");

const router = express.Router();

const courses = [];

// GET /courses → show list of courses
router.get("/", (req, res) => {
  // res.sendFile(path.join(rootDir, "views", "courses.html"));
  res.render("courses");
});

// GET /courses/add → show form to add new course
router.get("/add", (req, res) => {
  res.sendFile(path.join(rootDir, "views", "addCourse.html"));
});

// POST /courses/add → handle new course submission
router.post("/add", (req, res) => {
  console.log("New Course Added:", req.body.courseName);
  courses.push({ title: req.body.courseName, description: "Learning MERN" });
  console.log(courses);
  res.redirect("/courses");
});
// module.exports = router;
exports.router = router;
exports.courses = courses;