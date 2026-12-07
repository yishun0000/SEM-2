let authors = [
  { id: 'a1', name: 'Author One', bio: 'Bio of Author One' },
  { id: 'a2', name: 'Author Two', bio: 'Bio of Author Two' },
];

exports.getAllAuthors = (req, res) => {
    res.json(authors)
}
exports.getAuthorById = (req, res) => {
    author_id = req.params.id
    const filtered_author = authors.find((author) => author.id === author_id)
    res.json(filtered_author)
}