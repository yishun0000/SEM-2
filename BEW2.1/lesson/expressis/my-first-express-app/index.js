// Import the express module
const express = require("express");
const apiRoutes = require("./routes/api");

// Create an instance of express
const app = express();

// Define a middleware function
app.use((req, res, next) => {
  console.log(`Request method: ${req.method}, Request URL: ${req.url}`);
  next();
});

// Request -> What comes in
// Response -> What goes out

// Define a route
app.get("/", (req, res) => {
  res.send("Home Page Route");
});

// Route Parameters
app.get("/users/:userId", (req, res) => {
  res.send(`User ID: ${req.params.userId}`);
});

app.use("/api", apiRoutes);

// Start the server
const port = 5000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
