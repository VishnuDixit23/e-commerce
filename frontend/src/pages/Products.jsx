import axios from "axios";
import BASE_URL from "../config/BASE_URL";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const dispatch = useDispatch();


    useEffect(() => {
       
    async function fetchProducts() {
        try {
            const res = await axios.get(`${BASE_URL}/products?search=${search}&category=${category}`);
            setProducts(res.data);
        } catch (error) {
            console.log(error.response.data);
        }
    }
    fetchProducts();
    }, [search, category]);

    function handleAddToCart(product) {
        dispatch({
            type: "ADD_TO_CART",
            payload: { product, quantity: 1 }
        });
        toast.success("Added to Cart");
    }

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4 text-primary fw-bold">Products Page</h2>
            <div className="row mb-4">
                <div className="col-md-6 mb-2">
                    <input
                        type="text"
                        placeholder="Search Products"
                        className="form-control"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select
                        value={category}
                        className="form-select"
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="electronics">Electronics</option>
                        <option value="clothing">Clothing</option>
                    </select>
                </div>
                <div className="row g-4">
                    {products.length > 0 ? (
                        products.map((product) => (
                            <div className="col-md-4 col-sm-6" key={product._id}>
                                <div className="card h-100 shadow-sm">
                                    <img
                                        // This is the updated line
                                        src={`${BASE_URL}${product.image}`} 
                                        className="card-img-top"
                                        alt={product.name}
                                        style={{ height: "200px", objectFit: "contain" }}
                                    />
                                    <div className="card-body d-flex flex-column">
                                        <h3 className="card-title fw-semibold">{product.name}</h3>
                                        <p className="card-text text-muted mb-1">Category: {product.category}</p>
                                        <p className="card-text mb-1">Stock: {product.stock}</p>
                                        <h6 className="text-success mb-3">{product.price}</h6>
                                        <button
                                            className="btn btn-primary mt-auto"
                                            disabled={product.stock === 0}
                                            onClick={() => handleAddToCart(product)}
                                        >
                                            {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-muted">No products found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Products;