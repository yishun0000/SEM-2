const express = require('express');
const app = express();

app.use(express.json());

let books = [
  { id: 'b1', title: 'Book One', description: 'Description of book one', authorId: 'a1' },
  { id: 'b2', title: 'Book Two', description: 'Description of book two', authorId: 'a2' },
];

let reviews = [
  { id: 'r1', text: 'Amazing book!', bookId: 'b1' },
  { id: 'r2', text: 'Decent read.', bookId: 'b2' },
];

let authors = [ 
  { id: 'a1', name: 'Author One', bio: 'Bio of Author One' },
  { id: 'a2', name: 'Author Two', bio: 'Bio of Author Two' },
];

// --- Controllers ---

const getAllBooks = (req, res) => {
  res.json(books);
};

const getBookById = (req, res) => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
};

const getAllReviews = (req, res) => {
  res.json(reviews);
};

const getReviewById = (req, res) => {
  const review = reviews.find((r) => r.id === req.params.id);
  if (!review) {
    return res.status(404).json({ message: 'Review not found' });
  }
  res.json(review);
};

const getAllAuthors = (req, res) => {
  res.json(authors);
};

const getAuthorById = (req, res) => {
  const author = authors.find((a) => a.id === req.params.id);
  if (!author) {
    return res.status(404).json({ message: 'Author not found' });
  }
  res.json(author);
};

// --- Routes ---

app.get('/books', getAllBooks);
app.get('/books/:id', getBookById);

app.get('/reviews', getAllReviews);
app.get('/reviews/:id', getReviewById);

app.get('/authors', getAllAuthors);
app.get('/authors/:id', getAuthorById);

app.listen(5000, () => {
  console.log('Bookstore app is running on port 5000');
});