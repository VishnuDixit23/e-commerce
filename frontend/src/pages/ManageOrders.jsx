import axios from "axios";
import { useSelector } from "react-redux";
import BASE_URL from "../config/BASE_URL";
import { useEffect, useState } from "react";

function ManageOrders(){
    const { token } = useSelector((state)=> state.auth);
    const [orders, setOrders] = useState([]);
    async function fetchAllOrders(){
        try {
          const res = await axios.get(`${BASE_URL}/orders`,{
            headers: {
                Authorization: `Bearer ${token}`,
            }
          })  
          console.log(res.data);
          setOrders(res.data);
        } catch (error) {
            console.log(error.response.data);
        }
    };
    
    async function updateOrderStatus(id, status){
        try {
          const res = await axios.put(`${BASE_URL}/orders/${id}`,{status},{
            headers: {
                Authorization: `Bearer ${token}`,
            }
          })  
          console.log(res.data);
          fetchAllOrders();
        } catch (error) {
            console.log(error.response.data);
        }
    };

    useEffect(()=>{
        fetchAllOrders();
    },[])

    return(
        <div className="container mt-5">
      <h1 className="text-center text-primary mb-4">Manage Orders</h1>

      {orders.length === 0 ? (
        <div className="alert alert-warning text-center">No orders found</div>
      ) : (
                    <div className="row">
          {orders.map((order) => (
            <div className="col-md-6 mb-4" key={order._id}>
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">Order ID: {order._id}</h5>
                  <p>
                    <strong>User:</strong> {order.user?.name}
                  </p>
                  <p>
                    <strong>Total:</strong>{" "}
                    <span className="fw-bold text-success">
                      ₹{order.totalAmount}
                    </span>
                  </p>

                  <h6 className="mt-3">Products:</h6>
                  <ul className="list-group mb-3">
                    {order.products.map((item) => (
                      <li
                        key={item.product._id}
                        className="list-group-item d-flex align-items-center"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          height="50"
                          width="50"
                          className="me-3 rounded"
                          style={{ objectFit: "contain" }}
                        />
                        <div>
                          {item.product.name} <br />
                          <small className="text-muted">
                            Quantity: {item.quantity}
                          </small>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="d-flex justify-content-between align-items-center">
                    <span className="badge bg-info">{order.status}</span>
                    <select
                      className="form-select w-auto"
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order._id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>
                <div className="card-footer text-muted small">
                  Placed on: {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    )
}

export default ManageOrders;