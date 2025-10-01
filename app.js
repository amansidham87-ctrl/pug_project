const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

// Import route files
const coursesRoutes = require("./routes/courses");
const usersRoutes = require("./routes/users");

const app = express();

app.set("view engine", "pug");

app.set("views", "views");

const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: false })); // parse form data
app.use(express.static(path.join(__dirname, "public"))); // serve static files

// Routes
app.use("/courses", coursesRoutes.router); // handle /courses/*
app.use("/users", usersRoutes); // handle /users/*

// Home Page (root "/")
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// 404 handler (fallback for all unknown routes)
app.use((req, res) => {
  res.status(404).send("<h1>404 Page Not Found</h1>");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});