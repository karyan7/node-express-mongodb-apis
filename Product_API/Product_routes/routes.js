const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/products", (req, res) => {
    res.send("Product Home Page");
});

router.get("/api/products", productController.getProducts);

router.get("/api/products/:id", productController.getProductById);

router.post("/api/products", productController.addProduct);

router.patch("/api/products/:id", productController.updateProduct);

router.delete("/api/products/:id", productController.deleteProduct);

module.exports = router;