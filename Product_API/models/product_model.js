const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    p_id: Number,
    p_name: String,
    p_price: Number,
    qty: Number,
    discount: Number
});

module.exports = mongoose.model("Product", productSchema);