import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import BASE_URL from "../config/BASE_URL";
import { toast } from "react-toastify";
import { useMemo, useState } from "react";

// --- Sub-component for an empty cart ---
const EmptyCart = () => (
  <div className="text-center p-5">
    {/* You can use an SVG icon or an image here */}
    <i className="bi bi-cart-x" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
    <h3 className="mt-3">Your Cart is Empty</h3>
    <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
    <Link to="/products" className="btn btn-primary mt-2">
      Continue Shopping
    </Link>
  </div>
);

// --- Sub-component for a single cart item ---
const CartItem = ({ item, onUpdateQuantity, onRemove }) => (
  <div className="card mb-3 border-0 shadow-sm">
    <div className="row g-0">
      <div className="col-md-2 d-flex align-items-center justify-content-center p-2">
        <img
          src={item.product.image}
          className="img-fluid rounded-start"
          alt={item.product.name}
          style={{ maxHeight: "100px", maxWidth: "100px", objectFit: 'contain' }}
        />
      </div>
      <div className="col-md-10">
        <div className="card-body">
          <div className="d-flex justify-content-between">
            <h5 className="card-title fw-bold">{item.product.name}</h5>
            <h5 className="text-primary fw-bolder">₹{item.product.price * item.quantity}</h5>
          </div>
          <p className="card-text"><small className="text-muted text-capitalize">{item.product.category}</small></p>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
              <button className="btn btn-sm btn-outline-secondary" disabled={item.quantity === 1} onClick={() => onUpdateQuantity(item.product, -1)}>-</button>
              <span className="fw-semibold px-2">{item.quantity}</span>
              <button className="btn btn-sm btn-outline-secondary" onClick={() => onUpdateQuantity(item.product, 1)}>+</button>
            </div>
            <button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(item.product)}>Remove</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Sub-component for the order summary ---
const OrderSummary = ({ total, onPlaceOrder, isLoading }) => (
  <div className="card shadow-sm border-0 position-sticky" style={{ top: '2rem' }}>
    <div className="card-body">
      <h4 className="card-title fw-bold mb-4">Order Summary</h4>
      <div className="d-flex justify-content-between mb-2">
        <span>Subtotal</span>
        <span>₹{total}</span>
      </div>
      <div className="d-flex justify-content-between mb-3">
        <span>Shipping</span>
        <span className="text-success">FREE</span>
      </div>
      <hr />
      <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
        <span>Total</span>
        <span>₹{total}</span>
      </div>
      <div className="d-grid">
        <button className="btn btn-primary btn-lg" onClick={onPlaceOrder} disabled={isLoading}>
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              <span className="ms-2">Placing Order...</span>
            </>
          ) : 'Place Order'}
        </button>
      </div>
    </div>
  </div>
);


function Cart() {
  const { token } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalAmount = useMemo(() => {
    return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [items]);

  const handleUpdateQuantity = (product, quantity) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { product, quantity: quantity }
    });
  };
  
  const handleRemoveItem = (product) => {
    if (window.confirm(`Are you sure you want to remove ${product.name} from the cart?`)) {
      dispatch({
        type: "REMOVE_FROM_CART",
        payload: product._id,
      });
      toast.info(`${product.name} removed from cart`);
    }
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    const order = {
      products: items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      })),
      totalAmount,
    };
    try {
      await axios.post(`${BASE_URL}/orders`, order, {
        headers: { Authorization: `Bearer ${token}` }
      });
      dispatch({ type: "CLEAR_CART" });
      toast.success("Order placed successfully!");
      navigate('/orders');
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Failed to place order.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container my-5">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Your Shopping Cart</h1>
      </div>
      <div className="row">
        {/* Cart Items Column */}
        <div className="col-lg-8">
          {items.map((item) => (
            <CartItem 
              key={item.product._id} 
              item={item} 
              onUpdateQuantity={handleUpdateQuantity} 
              onRemove={handleRemoveItem}
            />
          ))}
        </div>
        {/* Order Summary Column */}
        <div className="col-lg-4">
          <OrderSummary 
            total={totalAmount}
            onPlaceOrder={handlePlaceOrder}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default Cart;