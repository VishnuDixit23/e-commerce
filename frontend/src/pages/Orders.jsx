import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import BASE_URL from "../config/BASE_URL";
import axios from "axios";

function Orders() {
    const { token } = useSelector((state) => state.auth);
    const [orders, setOrders] = useState([])
    async function fetchOrders() {
        try {
            const res = await axios.get(`${BASE_URL}/orders/myorders`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log(res.data);
            setOrders(res.data);
        } catch (error) {
            console.log(error.response)
        }
    };


    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <div className="container mt-5">
            <h1 className="text-center text-primary mb-4">Orders Page</h1>
            {
                orders.length === 0 ? (
                    <div className="alert alert-info text-center">
                        <h5>No orders found</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {orders.map((order) => (
                            <div className="col-md-6" key={order._id}>
                                <div className="card shadow-sm border-0">
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">Order ID: {order._id}</h5>
                                        <p className="mb-1">
                                            <strong>Total:</strong>{" "}
                                            <span className="text-success fw-semibold">
                                                ₹{order.totalAmount}
                                            </span>
                                        </p>
                                        <p className="mb-3">
                                            <strong>Status:</strong>{" "}
                                            <span
                                                className={`badge ${order.status === "Delivered"
                                                        ? "bg-success"
                                                        : order.status === "Pending"
                                                            ? "bg-warning text-dark"
                                                            : "bg-secondary"
                                                    }`}
                                            >
                                                {order.status}
                                            </span>
                                        </p>

                                        {/* Products Table */}
                                        <h6 className="fw-semibold mb-2">Products:</h6>
                                        <div className="table-responsive">
                                            <table className="table table-sm table-bordered align-middle text-center">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>Image</th>
                                                        <th>Name</th>
                                                        <th>Quantity</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {order.products.map((item) => (
                                                        <tr key={item.product._id}>
                                                            <td>
                                                                <img
                                                                    src={item.product.image}
                                                                    alt={item.product.name}
                                                                    style={{ height: "50px", objectFit: "contain" }}
                                                                />
                                                            </td>
                                                            <td>{item.product.name}</td>
                                                            <td className="fw-semibold">{item.quantity}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
    )
}

export default Orders;