const express = require('express');
const app = express();

const book_routes = require("./routes/book_routes")
const author_routes = require("./routes/author_routes")
const review_routes = require("./routes/review_routes")

// Your routing and controller code goes here
app.use("/books", book_routes)
app.use("/authors", author_routes)
app.use("/reviews", review_routes)

app.listen(3000, () => {
  console.log('Bookstore app is running on port 3000');
});