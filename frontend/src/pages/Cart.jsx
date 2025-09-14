import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import BASE_URL from "../config/BASE_URL";
import { toast } from "react-toastify";

function Cart(){
    const { token } = useSelector((state)=> state.auth);
    const { items } = useSelector((state)=> state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const totalAmount = items.reduce((total, item) => total + item.product.price * item.quantity,0);

    function handleQuantity(product, quantity){
        dispatch({
            type: "ADD_TO_CART",
            payload: {product, quantity: quantity}
        });

    }

    async function handlePlaceOrder(){
        const order = {
            products : items.map((item)=>({
                product: item.product._id,
                quantity: item.quantity,
            })),
            totalAmount,
        }
        try {
            const res = await axios.post(`${BASE_URL}/orders`, order,{
                headers: { Authorization: `Bearer ${token}`}
            });
            console.log(res.data);
            dispatch({
                type: "CLEAR_CART"
            })
            toast.success("Order placed")
            navigate('/orders')
        } catch (error) {
            console.log(error.response.data)
            toast.error(error.response.data.message)
        }
    }
    return(
        <div className="container mt-5">
            <h1 className="text-center text-primary mb-4">Cart Page</h1>
            {
                items.length === 0 ? (
                    <div className="alert alert-info text-center">
                        <h5>Your cart is empty</h5>
                    </div>
                ) : (
                    <>
                        <div className="table-responsive">
                            <table className="table table-bordered align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Price (₹)</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.product._id}>
                    <td>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        style={{ height: "80px", objectFit: "contain" }}
                      />
                    </td>
                    <td className="fw-semibold">{item.product.name}</td>
                    <td className="text-success fw-bold">{item.product.price}</td>
                    <td>{item.product.category}</td>
                    <td>
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          disabled={item.quantity === 1}
                          onClick={() => handleQuantity(item.product, -1)}
                        >
                          -
                        </button>
                        <span className="fw-semibold">{item.quantity}</span>
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => handleQuantity(item.product, 1)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => {
                          dispatch({
                            type: "REMOVE_FROM_CART",
                            payload: item.product._id,
                          });
                          toast.info("Item removed from cart");
                        }}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mt-4 p-3 border rounded shadow-sm">
            <h5 className="mb-0 fw-bold">
              Total: <span className="text-success">₹{totalAmount}</span>
            </h5>
            <button className="btn btn-primary btn-lg" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
                    </>
                )
            }
        </div>
    )
}

export default Cart;