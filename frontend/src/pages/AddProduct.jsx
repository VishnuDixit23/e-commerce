import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import BASE_URL from "../config/BASE_URL";
import { useSelector } from 'react-redux';

const AddProduct = () => {
    const [productData, setProductData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const navigate = useNavigate();

    // Correctly get the token from your state structure
    const { token } = useSelector((state) => state.auth); 

    const handleChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!token) {
            alert("You must be logged in to add products.");
            return;
        }

        const formData = new FormData();
        for (const key in productData) {
            formData.append(key, productData[key]);
        }
        formData.append('image', imageFile);

        try {
            await axios.post(`${BASE_URL}/products`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}` // This is the crucial line
                },
            });
            alert('Product added successfully!');
            navigate('/products');
        } catch (error) {
            console.error('Error adding product:', error.response.data);
            alert('Failed to add product. Please check the console for details.');
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-primary fw-bold">Add New Product</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Product Name</label>
                    <input type="text" className="form-control" id="name" name="name" value={productData.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Description</label>
                    <textarea className="form-control" id="description" name="description" value={productData.description} onChange={handleChange} required></textarea>
                </div>
                <div className="mb-3">
                    <label htmlFor="price" className="form-label">Price</label>
                    <input type="number" className="form-control" id="price" name="price" value={productData.price} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="category" className="form-label">Category</label>
                    <input type="text" className="form-control" id="category" name="category" value={productData.category} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="stock" className="form-label">Stock</label>
                    <input type="number" className="form-control" id="stock" name="stock" value={productData.stock} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="image" className="form-label">Product Image</label>
                    <input type="file" className="form-control" id="image" name="image" onChange={handleImageChange} required />
                </div>
                <button type="submit" className="btn btn-primary">Add Product</button>
            </form>
        </div>
    );
};

export default AddProduct;