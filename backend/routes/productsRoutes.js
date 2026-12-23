
const express = require("express");

const { protect } = require("../middlewares/authMiddleware.js");
const { admin } = require("../middlewares/adminAuth.js");

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const multer = require("multer");
const upload = multer({ dest: "uploads/" });

const router = express.Router();

router.route("/")
    .get(getProducts)
    .post(protect, admin, upload.single("imagesUrl"), createProduct);

router.route("/:id")
    .get(getProductById)
    .put(protect, admin, upload.single("imagesUrl"), updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;

