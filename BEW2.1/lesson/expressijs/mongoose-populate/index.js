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

mongoose
  .connect(
    "mongodb+srv://yishunnigel26n_db_user:gsVsmXl16Rh3NTwg@b-19-shun.e5yoaxr.mongodb.net/mongoose-population",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, async () => {
      getAllBlog();
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));
