const mongoose = require("mongoose");
const Blog = require("./models/Blog");

mongoose
  .connect(
    "mongodb+srv://yishunnigel26n_db_user:PpolZgKKa5usACYg@b-19-shun.e5yoaxr.mongodb.net/mongoose-blog",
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
const getAllBlogs = async () => {
  const allArticles = await Blog.find({});
  console.log(allArticles);
};
getAllBlogs();

// savedNewBlog();
