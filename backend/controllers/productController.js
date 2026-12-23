const Product = require("../models/product");
const cloudinary = require("../config/cloudinary");

const getProducts = async (req, res) => {
    try {
        res.json(await Product.find({}));
    } catch (error) {
        res.status(500).json({ message: "server error!" });
    }
}

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) res.json(product);
        else res.status(404).json({ message: "Product not found!" });
    } catch (error) {
        res.status(500).json({ message: "server error!" });
    }
}

const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, category } = req.body;
        let imagesUrl = '';
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            imagesUrl = result.secure_url;
        }
        const newProduct = await Product.create({ name, description, price, stock, category, imagesUrl });
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("CREATE PRODUCT ERROR:", error);
        res.status(500).json({ message: "server error!" });
    }
}

const updateProduct = async (req, res) => {
    try {
        const { name, description, price, stock, category } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found!"
            });
        }

        product.name = name ?? product.name;
        product.description = description ?? product.description;
        product.price = price ?? product.price;
        product.stock = stock ?? product.stock;
        product.category = category ?? product.category;

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path);
            product.imagesUrl = result.secure_url;
        }

        const updatedProduct = await product.save();

        res.status(200).json(updatedProduct);

    } catch (error) {
        console.error("UPDATE PRODUCT ERROR:", error);
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await product.deleteOne();
            res.json({message:"product removed!!"});
        }else{
            res.status(404).json({message:"Product not found!"});
        }
    } catch {
        res.status(500).json({ message: "server error!" });
    }
}

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}
