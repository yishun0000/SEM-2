// The long way
// const mongoose = require("mongoose")
// const { Schema, model } = mongoose;

// The shorter way - 1 line
const { Schema, model } = require("mongoose");

const blogSchema = new Schema({
  title: String,
  slug: String,
  published: Boolean,
  author: String,
  content: String,
  tags: [String],
  createdAt: Date,
  updatedAt: Date,
  comments: [{ user: String, content: String, votes: Number }],
});

//Remember - Schema is just a ruleset.The one that actually interacts with your database is actually the model

const Blog = model("Blog", blogSchema);
module.exports = Blog;

// // Another way you can see these kind of codes
// const mongoose = require("mongoose")
// // Sometimes, people will write their codes like this
// const blogSchema = new mongoose.Schema({
//   title: String,
//   slug: String,
//   published: Boolean,
//   author: String,
//   content: String,
//   tags: [String],
//   createdAt: Date,
//   updatedAt: Date,
//   comments: [{ user: String, content: String, votes: Number }]
// });

// // Take note that i use "mongoose.model" here, so the one on top you should use...
// const Blog = model('Blog', blogSchema);
// module.exports = Blog;
