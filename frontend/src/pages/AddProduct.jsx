import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import BASE_URL from "../config/BASE_URL";
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const AddProduct = () => {
    const [productData, setProductData] = useState({
        name: '',
        description: '',
        price: '',
        category: '', // Default to an empty string for the select input
        stock: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    
    const navigate = useNavigate();
    const { token } = useSelector((state) => state.auth);

    // Clean up the image preview URL to prevent memory leaks
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData({ ...productData, [name]: value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            // Create a temporary URL for the preview
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!productData.name.trim()) newErrors.name = "Product name is required.";
        if (!productData.description.trim()) newErrors.description = "Description is required.";
        if (productData.price <= 0) newErrors.price = "Price must be a positive number.";
        if (!productData.category) newErrors.category = "Please select a category.";
        if (productData.stock < 0) newErrors.stock = "Stock cannot be negative.";
        if (!imageFile) newErrors.image = "Product image is required.";
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error("Please fix the errors before submitting.");
            return;
        }

        setIsLoading(true);
        const formData = new FormData();
        Object.keys(productData).forEach(key => {
            formData.append(key, productData[key]);
        });
        formData.append('image', imageFile);

        try {
            await axios.post(`${BASE_URL}/products`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                },
            });
            toast.success('Product added successfully!');
            navigate('/products');
        } catch (error) {
            const errorMessage = error.response?.data?.message || 'Failed to add product.';
            toast.error(errorMessage);
            console.error('Error adding product:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // Example categories - ideally, these would be fetched from an API
    const categories = ['shoes', 'electronics', 'clothing', 'books'];

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-sm border-0">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4 text-primary text-black fw-bold">Add New Product</h2>
                            <form onSubmit={handleSubmit} noValidate>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">Product Name</label>
                                    <input type="text" className={`form-control ${errors.name && 'is-invalid'}`} id="name" name="name" value={productData.name} onChange={handleChange} />
                                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label">Description</label>
                                    <textarea className={`form-control ${errors.description && 'is-invalid'}`} id="description" name="description" rows="3" value={productData.description} onChange={handleChange}></textarea>
                                    {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                                </div>
                                
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="price" className="form-label">Price ($)</label>
                                        <input type="number" className={`form-control ${errors.price && 'is-invalid'}`} id="price" name="price" value={productData.price} onChange={handleChange} min="0.01" step="0.01"/>
                                        {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <label htmlFor="stock" className="form-label">Stock</label>
                                        <input type="number" className={`form-control ${errors.stock && 'is-invalid'}`} id="stock" name="stock" value={productData.stock} onChange={handleChange} min="0"/>
                                        {errors.stock && <div className="invalid-feedback">{errors.stock}</div>}
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="category" className="form-label">Category</label>
                                    <select className={`form-select ${errors.category && 'is-invalid'}`} id="category" name="category" value={productData.category} onChange={handleChange}>
                                        <option value="" disabled>-- Select a Category --</option>
                                        {categories.map(cat => <option key={cat} value={cat} className="text-capitalize">{cat}</option>)}
                                    </select>
                                    {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="image" className="form-label">Product Image</label>
                                    <input type="file" className={`form-control ${errors.image && 'is-invalid'}`} id="image" name="image" onChange={handleImageChange} accept="image/*"/>
                                    {errors.image && <div className="invalid-feedback">{errors.image}</div>}
                                </div>

                                {imagePreview && (
                                    <div className="mb-3 text-center">
                                        <img src={imagePreview} alt="Product Preview" style={{ maxWidth: '200px', maxHeight: '200px', marginTop: '10px', borderRadius: '8px' }}/>
                                    </div>
                                )}

                                <div className="d-grid">
                                    <button type="submit" className="btn btn-primary bg-white text-black btn-lg" disabled={isLoading}>
                                        {isLoading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                <span className="ms-2">Adding...</span>
                                            </>
                                        ) : 'Add Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;