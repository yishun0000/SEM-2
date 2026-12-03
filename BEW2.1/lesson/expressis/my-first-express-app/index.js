// Import the express modules
const express = require("express");

// Create an instance of express
const app = express();

// dEFINE A ROUTE
app.get("/", (req, res) => res.send("Hello world"));
app.get("/hello", (req, res) => {
  res.send("With a slash Hello");
});

// Start the sever
const port = 3000;
app.listen(port, () => {
  console.log("Sever is running at http://localhost:$(port)");
});
