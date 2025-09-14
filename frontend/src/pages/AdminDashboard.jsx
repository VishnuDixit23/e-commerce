import axios from "axios";
import { useEffect, useState } from "react";
import BASE_URL from "../config/BASE_URL";
import { useSelector } from "react-redux";

function AdminDashboard(){
    const [products, setProducts] = useState([]);
    const { token } = useSelector((state)=> state.auth);
    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        image: ""
    });
    const [editId, setEditId] = useState(null);

    async function fetchProducts(){
        try {
            const res = await axios.get(`${BASE_URL}/products`);
            setProducts(res.data);
        } catch (error) {
            console.log(error.response.data);
        }
    }
    
    useEffect(()=>{
        fetchProducts()
    },[])

    async function handleSubmit(e){
        e.preventDefault();
        if(editId){
            try {
                const res = await axios.put(`${BASE_URL}/products/${editId}`,form,{
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });
                console.log(res.data);
                setForm({
                    name: "",
                    description: "",
                    price: "",
                    category: "",
                    stock: "",
                    image: ""
                });
                setEditId(null);
                fetchProducts();
            } catch (error) {
                console.log(error.response.data)
            }
            return
        }
        try {
            const res = await axios.post(`${BASE_URL}/products`,form,{
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            console.log(res.data);
            setForm({
                name: "",
                description: "",
                price: "",
                category: "",
                stock: "",
                image: ""
            });
            fetchProducts();
        } catch (error) {
            console.log(error.response.data)
        }
    }
    
    async function handleDelete(id){
        try {
            const res = await axios.delete(`${BASE_URL}/products/${id}`,{
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });
            console.log(res.data);
            fetchProducts();
        } catch (error) {
            console.log(error.response.data)
        }
    }
    
    async function handleUpdate(product){
       setForm({ 
            name: product.name, 
            description: product.description, 
            price: product.price, 
            category: product.category, 
            stock: product.stock, 
            image: product.image 
        });
        setEditId(product._id);
    }

    function clearForm(){
        setForm({
                    name: "",
                    description: "",
                    price: "",
                    category: "",
                    stock: "",
                    image: ""
                });
                setEditId(null);
    }

    return(
        <div className="container mt-5">
            <h1 className="text-center text-primary mb-4">Admin Dashboard - Manage Products</h1>
            <div className="card shadow-sm p-4 mb-5">
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="number"
              className="form-control"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="">Select Category</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
            </select>
          </div>
          <div className="col-md-4">
            <input
              type="number"
              className="form-control"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              required
            />
          </div>
          <div className="col-12">
            <input
              type="text"
              className="form-control"
              placeholder="Image URL"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              required
            />
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              {editId ? "Update Product" : "Add Product"}
            </button>
            {editId && (
              <button type="button" className="btn btn-secondary" onClick={clearForm}>
                Clear
              </button>
            )}
          </div>
        </form>
      </div>
            <div className="row g-4">
        {products.map((product) => (
          <div className="col-md-4" key={product._id}>
            <div className="card shadow-sm h-100">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: "200px", objectFit: "contain" }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-muted">{product.description}</p>
                <p className="fw-bold text-success">₹{product.price}</p>
                <p>
                  <span className="badge bg-info">{product.category}</span>{" "}
                  <span className="badge bg-secondary">Stock: {product.stock}</span>
                </p>
              </div>
              <div className="card-footer d-flex justify-content-between">
                <button className="btn btn-warning btn-sm" onClick={() => handleUpdate(product)}>
                  Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product._id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
        </div>
    )
}

export default AdminDashboard;