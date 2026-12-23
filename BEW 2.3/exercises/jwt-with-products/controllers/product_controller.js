const Product = require("../models/Product");

exports.allProducts = async (req, res) => {
  res.json(await Product.find());
};

exports.getProductById = async (req, res) => {
  res.json(await Product.findById(req.params.id));
};
