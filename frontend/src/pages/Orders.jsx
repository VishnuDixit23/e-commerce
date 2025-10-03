import { useSelector } from "react-redux";
import { useEffect, useState, useCallback } from "react";
import BASE_URL from "../config/BASE_URL";
import axios from "axios";
import { toast } from "react-toastify";

// --- Helper function for status badge styling ---
const getStatusBadgeClass = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-success";
    case "Pending":
      return "bg-warning text-dark";
    case "Cancelled":
      return "bg-danger";
    default:
      return "bg-secondary";
  }
};

// --- Sub-component for a single order item ---
const OrderItem = ({ order, index }) => {
  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${order._id}`}>
        <button
          className={`accordion-button ${index > 0 ? 'collapsed' : ''}`}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${order._id}`}
          aria-expanded={index === 0}
          aria-controls={`collapse-${order._id}`}
        >
          <div className="d-flex justify-content-between w-100 me-3">
            <span className="fw-bold">Order: #{order._id.substring(0, 8)}...</span>
            <span className="text-muted">{orderDate}</span>
            <span className="text-primary fw-bold">₹{order.totalAmount}</span>
            <span className={`badge ${getStatusBadgeClass(order.status)}`}>{order.status}</span>
          </div>
        </button>
      </h2>
      <div
        id={`collapse-${order._id}`}
        className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
        aria-labelledby={`heading-${order._id}`}
        data-bs-parent="#ordersAccordion"
      >
        <div className="accordion-body">
          <h6 className="fw-semibold mb-3">Products in this order:</h6>
          <ul className="list-group list-group-flush">
            {order.products.map((item) => (
              <li key={item.product._id} className="list-group-item d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    style={{ height: "50px", width: '50px', objectFit: "contain", marginRight: '15px' }}
                  />
                  <span>{item.product.name}</span>
                </div>
                <span className="badge bg-primary rounded-pill">
                  Quantity: {item.quantity}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};


// --- Main Orders Component ---
function Orders() {
  const { token } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${BASE_URL}/orders/myorders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Sort orders by most recent date first
      const sortedOrders = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sortedOrders);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to fetch your orders.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);
  
  const renderContent = () => {
    if (loading) {
      return <div className="text-center p-5"><div className="spinner-border" role="status"><span className="visually-hidden">Loading...</span></div></div>;
    }
    if (error) {
      return <div className="alert alert-danger text-center">{error}</div>;
    }
    if (orders.length === 0) {
      return <div className="alert alert-info text-center"><h5>You have no past orders.</h5></div>;
    }
    return (
      <div className="accordion" id="ordersAccordion">
        {orders.map((order, index) => (
          <OrderItem key={order._id} order={order} index={index} />
        ))}
      </div>
    );
  };

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="display-5 fw-bold">Your Orders</h1>
        <p className="lead text-muted">A history of all your purchases.</p>
      </div>
      {renderContent()}
    </div>
  );
}

export default Orders;