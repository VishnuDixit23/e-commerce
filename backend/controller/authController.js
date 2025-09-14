const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const transporter = require('../config/emailConfig'); // Assuming you have an email config file here

// Register
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).send({ message: "Name, Email, and Password Field Required" });
        }
        // Check if User Exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).send({ message: "User already exists" });
        }

        // Hash Password
        const hashedPassword = bcrypt.hashSync(password.trim(), 10);

        user = new User({
            name: name.trim(),
            email: email.trim(),
            password: hashedPassword,
        });

        await user.save();

        // Send a welcome email after successful registration
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Welcome to Our E-commerce Store!',
            html: `
                <p>Hello ${user.name},</p>
                <p>Thank you for registering an account with us. We're excited to have you on board!</p>
                <p>Start shopping now!</p>
                <p>Best regards,<br>The E-commerce Team</p>
            `,
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending registration email:', error);
            } else {
                console.log('Registration email sent:', info.response);
            }
        });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id, isAdmin: user.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(201).send({
            token,
            user: {
                id: user._id, name, email, isAdmin: user.isAdmin
            }
        });
    } catch (error) {
        console.log("Error in User registration: ", error);
        res.status(500).send({ message: "Internal Server Error" });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email.trim() || !password.trim()) {
            return res.status(400).send({ message: "Email and Password Field Required" });
        }
        // Check if User Exists
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).send({ message: "User not found, try to register first" });
        }


        // Verify Password
        const isMatched = await bcrypt.compare(password, user.password);

        if (!isMatched) {
            return res.status(400).send({ message: "Invalid Credentials" });
        }

        // Send a login notification email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: 'Login Notification',
            html: `
                <p>Hello ${user.name},</p>
                <p>This is a notification that your account was logged into from a new device or location.</p>
                <p>If this was not you, please secure your account immediately.</p>
                <p>Best regards,<br>The E-commerce Team</p>
            `,
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Error sending login email:', error);
            } else {
                console.log('Login email sent:', info.response);
            }
        });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id, isAdmin: user.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).send({
            token,
            user: {
                id: user._id, name: user.name, email, isAdmin: user.isAdmin
            }
        });
    } catch (error) {
        console.log("Error in User login: ", error);
        res.status(500).send({ message: "Internal Server Error" });
    }
};