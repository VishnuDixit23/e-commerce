const Order = require("../models/Order");
const User = require("../models/User"); // Import User model to get email
const transporter = require('../config/emailConfig'); // Assuming you have an email config file here

//Place order (authenticated users)
exports.placeOrder = async (req, res) => {
    try {
        const { products, totalAmount } = req.body;
        const userId = req.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).send({ message: "User not found" });
        }

        const order = new Order({
            user: userId,
            products,
            totalAmount,
        });

        await order.save();

        // Send order confirmation email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Order Confirmation',
            html: `
                <p>Hello ${user.name},</p>
                <p>Thank you for your order! Your order has been successfully placed. Here are the details:</p>
                <p><strong>Order ID:</strong> ${order._id}</p>
                <p><strong>Total Amount:</strong> $${order.totalAmount}</p>
                <p>We will notify you once the status changes.</p>
                <p>Best regards,<br>The E-commerce Team</p>
            `,
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending order confirmation email:', error);
            } else {
                console.log('Order confirmation email sent:', info.response);
            }
        });

        res.status(201).send(order);
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
};

//Get user order (authenticated users)
exports.getUserOrder = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).populate('products.product');
        res.status(200).send(orders);
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
};

//Get all users order (admin only)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user products.product');
        res.status(200).send(orders);
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
};

//Update order status (admin only)
exports.changeOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const id = req.params.id;
        const order = await Order.findById(id).populate('user');
        if (!order) {
            return res.status(404).send({ message: "Order not found" });
        }

        order.status = status || order.status;

        await order.save();
        
        // Send order status change email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: order.user.email, // Get the user's email from the populated user object
            subject: 'Order Status Updated',
            html: `
                <p>Hello ${order.user.name},</p>
                <p>The status of your order <strong>#${order._id}</strong> has been updated to: <strong>${order.status}</strong>.</p>
                <p>Thank you for shopping with us!</p>
                <p>Best regards,<br>The E-commerce Team</p>
            `,
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending status update email:', error);
            } else {
                console.log('Status update email sent:', info.response);
            }
        });

        res.status(200).send(order);
    } catch (error) {
        res.status(500).send({ message: "Internal server error" });
    }
};