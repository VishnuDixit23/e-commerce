const Product = require('../models/Product');

//Get all product (public)
exports.getAllProducts = async (req, res) => {
    try {
        const { search, category } = req.query;
        let query = {};
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }
        if (category) {
            query.category = category;
        }

        const products = await Product.find(query);
        res.status(200).send(products);
    } catch (error) {
        console.log("Error in Get all product: ", error);
        res.status(500).send({ message: 'Internal server error' });
    }
}

//Get single product (public)
exports.getSingleProducts = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }
        res.status(200).send(product);
    } catch (error) {
        console.log("Error in Get single product: ", error);
        res.status(500).send({ message: 'Internal server error' });
    }
}

//Create product (admin only)
// Create product (Authenticated users only)
exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        // The image file is now in req.file, not req.body
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

        // This is the updated code
        if (!name || !description || !price || !category || !stock || !imagePath) {
            return res.status(400).send({ message: "All fields are required" });
        }

        const product = new Product({
            name,
            description,
            price,
            category,
            stock,
            image: imagePath // Save the image path
        });

        await product.save();
        res.status(201).send(product);
    } catch (error) {
    console.error("Error in Create product:", error.message);
    res.status(500).send({ message: 'Internal server error', error: error.message });
}
};
//Update product (admin only)
exports.updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        const id = req.params.id;
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }

        // Update fields if they are provided in the request body
        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;
        product.stock = stock || product.stock;
        
        // Update the image only if a new file was uploaded
        if (imagePath) {
            product.image = imagePath;
        }

        await product.save();
        res.status(200).send(product);
    } catch (error) {
        console.log("Error in Update product: ", error);
        res.status(500).send({ message: 'Internal server error' });
    }
}

//Delete product (admin only)
exports.deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).send({ message: "Product not found" });
        }

        await product.deleteOne({ id });
        res.status(200).send({ message: "Product deleted" });
    } catch (error) {
        console.log("Error in Delete product: ", error);
        res.status(500).send({ message: 'Internal server error' });
    }
};