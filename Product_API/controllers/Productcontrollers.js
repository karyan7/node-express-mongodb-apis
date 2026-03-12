const Product = require("../models/productModel");

exports.getProducts = async (req, res) => {
    const data = await Product.find();
    res.json(data);
};

exports.getProductById = async (req, res) => {
    const data = await Product.findById(req.params.id);
    res.json(data);
};

exports.addProduct = async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
};

exports.updateProduct = async (req, res) => {
    const data = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(data);
};

exports.deleteProduct = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Product Deleted");
};