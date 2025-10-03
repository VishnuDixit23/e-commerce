import axios from "axios";
import BASE_URL from "../config/BASE_URL";
import { useEffect, useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

// --- Sub-component for the Product Card ---
// Breaking the UI into smaller components makes the code cleaner.
const ProductCard = ({ product, onAddToCart }) => (
  <div className="col-lg-4 col-md-6 mb-4">
    <div className="card h-100 shadow-sm border-0">
      <img
        src={product.image}
        className="card-img-top p-3"
        alt={product.name}
        style={{ height: "250px", objectFit: "contain" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{product.name}</h5>
        <p className="card-text text-muted small mb-2">
          Category: {product.category}
        </p>
        <p className="card-text mb-2">
          <span className="fw-medium">Stock:</span> {product.stock}
        </p>
        <h4 className="card-text text-primary fw-bolder mb-3">${product.price}</h4>
        <button
          className="btn btn-primary mt-auto"
          disabled={product.stock === 0}
          onClick={() => onAddToCart(product)}
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  </div>
);

// --- Main Products Component ---
function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // For dynamic categories
  
  // State for immediate input value
  const [searchTerm, setSearchTerm] = useState(""); 
  // State for the value used in the API call (after delay)
  const [debouncedSearch, setDebouncedSearch] = useState(""); 
  const [category, setCategory] = useState("");
  
  // States for loading and error handling
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();

  // --- Effect for Debouncing Search Input ---
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500); // Wait 500ms after user stops typing

    return () => {
      clearTimeout(timerId); // Cleanup timer on unmount or if searchTerm changes
    };
  }, [searchTerm]);


  // --- Effect to Fetch Categories (runs once) ---
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // In a real app, you would fetch this from your backend
        // const res = await axios.get(`${BASE_URL}/categories`);
        // setCategories(res.data);
        
        // Using mock data for demonstration
        setCategories(['shoes', 'electronics']);
      } catch (err) {
        console.error("Failed to fetch categories", err);
      }
    };
    fetchCategories();
  }, []);

  // --- Effect to Fetch Products ---
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(
        `${BASE_URL}/products?search=${debouncedSearch}&category=${category}`
      );
      setProducts(res.data);
    } catch (err) {
      setError("Failed to fetch products. Please try again later.");
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, category]); // Dependencies for re-fetching

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { product, quantity: 1 },
    });
    toast.success(`${product.name} added to cart!`);
  };
  
  const renderContent = () => {
    if (loading) {
      return <div className="text-center"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>;
    }
    if (error) {
      return <div className="alert alert-danger text-center">{error}</div>;
    }
    if (products.length === 0) {
      return <p className="text-center text-muted">No products found.</p>;
    }
    return (
      <div className="row">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>
    );
  };

  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Our Products</h2>
        <p className="lead text-muted">Browse our collection of high-quality items</p>
      </div>

      {/* --- Filters --- */}
      <div className="row mb-4 justify-content-center">
        <div className="col-md-5 mb-3">
          <input
            type="text"
            placeholder="Search by name..."
            className="form-control form-control-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-3">
          <select
            value={category}
            className="form-select form-select-lg"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat} className="text-capitalize">{cat}</option>
            ))}
          </select>
        </div>
      </div>
      
      {/* --- Products Grid --- */}
      {renderContent()}
    </div>
  );
}

export default Products;