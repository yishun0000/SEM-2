const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/Blog");
const Comment = require("./models/Comment");

const app = express();
const PORT = 3000;

const getAllBlog = async () => {
  const blogPost = await Blog.findById("6b21ef543ed2f31bccea8f4e").populate(
    "comments",
  );
  console.log(blogPost);
};

const saveNewBlogError = async () => {
  const newBlogWithError = new Blog({
    title: 123,
  });
  newBlogWithError
    .save()
    .then(() => console.log("Blog post saved!"))
    .catch((e) => console.log(e));
};

const findBlogWithError = async () => {
  try {
    const blogWithError = await Blog.findOne({ title: "Non-Existent Article" });
    console.log(blogWithError);
  } catch (err) {
    console.log(err);
  }
};
mongoose
  .connect(
    "mongodb+srv://yishunnigel26n_db_user:gsVsmXl16Rh3NTwg@b-19-shun.e5yoaxr.mongodb.net/mongoose-population",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, async () => {
      getAllBlog();
      saveNewBlogError();
      findBlogWithError();
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
