const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/product');
const orderRoutes = require('./routes/order');
const path = require('path');

dotenv.config();

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the 'uploads' directory with the /api prefix
app.use('/api/uploads', express.static(path.join(__dirname, 'uploads')));

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

//MongoDB Connection
const mongoURI = process.env.DB_URI;
mongoose.connect(mongoURI)
.then(()=>{
    console.log('MongoDB connected');
}).catch((err)=>{
    console.log("MongoDB connection error: ", err);
})

//Basic Route
app.get('/',(req,res)=>{
    res.send('E-commerce Backend API');
})

//Start Server
const PORT = process.env.PORT || 9000;
app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`);
})