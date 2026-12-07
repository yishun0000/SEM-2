let books = [
  { id: 'b1', title: 'Book One', description: 'Description of book one', authorId: 'a1' },
  { id: 'b2', title: 'Book Two', description: 'Description of book two', authorId: 'a2' },
];

exports.getAllBooks = (req, res) => {
    res.json(books)
}
exports.getBookById = (req, res) => {
    book_id = req.params.id
    const filtered_book = books.find((book) => book.id === book_id)
    res.json(filtered_book)
}