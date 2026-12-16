const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(
    "mongodb+srv://yishunnigel26n_db_user:gsVsmXl16Rh3NTwg@b-19-shun.e5yoaxr.mongodb.net/mongoose-blog",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const savedNewBlog = async () => {
  const article = new Blog({
    title: "Awesome Post!",
    slug: "awesome-post",
    published: true,
    content: "This is the best post ever",
    tags: ["featured", "announcement"],
  });
  await article.save();
};

const getAllBlog = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};

const getFirstBlog = async () => {
  const firstArticle = await Blog.findOne({});
  console.log(firstArticle);
};

const getOneBlogById = async () => {
  const article = await Blog.findById("6b1a12cf1e6d291f5febce34");
  console.log(article);
};

const updateBlogById = async () => {
  const article = await Blog.findById("6b1a12cf1e6d291f5febce34");
  article.title = "The Most Awesomest Post!!";
  article.save();
  console.log(article);
};

const deleteBlog = async () => {
  const article = await Blog.findByIdAndDelete("6b1a12cf1e6d291f5febce34");
  console.log(article);
};

const deleteManyBlog = async () => {
  const blog = await Blog.deleteMany({ title: "Awesome Post" });
  console.log(blog);
};

const createErrorBlog = async () => {
  const errorBlog = new Blog({
    // title: "ABC123",
    slug: "This-IsA-New-Post",
    author: "Morgan Freeman",
  });
  await errorBlog.save();
  console.log(errorBlog);
};

// deleteManyBlog();
// getFirstBlog()
// getAllBlog()
// savedNewBlog()
