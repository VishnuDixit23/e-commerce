const express = require('express');
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const router = express.Router();
const orderControllers = require("../controller/orderController");

//Place order (authenticated users)
router.post('/', authMiddleware, orderControllers.placeOrder);
//Get user order (authenticated users)
router.get('/myorders', authMiddleware, orderControllers.getUserOrder);
//Get all users order (admin only)
router.get('/', authMiddleware, adminMiddleware, orderControllers.getAllOrders);
//Update order status (admin only)
router.put('/:id', authMiddleware, adminMiddleware, orderControllers.changeOrderStatus);

module.exports = router;