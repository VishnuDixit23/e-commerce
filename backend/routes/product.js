const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const productController = require('../controller/productController');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Configure multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Store images in the 'uploads' folder
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // Use a unique filename
    }
});

const upload = multer({ storage: storage });

// Get all products (public)
router.get('/', productController.getAllProducts);

// Get single product (public)
router.get('/:id', productController.getSingleProducts);

// Create product (Authenticated users only)
router.post('/', authMiddleware, upload.single('image'), productController.createProduct);

// Update product (Authenticated users only)
router.put('/:id', authMiddleware, upload.single('image'), productController.updateProduct);

// Delete product (Authenticated users only)
router.delete('/:id', authMiddleware, productController.deleteProduct);

module.exports = router;