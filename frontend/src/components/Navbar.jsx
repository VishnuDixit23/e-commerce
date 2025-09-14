import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Navbar(){
    const { isAuthenticated, user } = useSelector((state)=> state.auth);
    const dispatch = useDispatch();

    function handleLogout (){
        dispatch({type: "LOGOUT"});
        toast.success("User logout...!")
    }
    return(
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark px-8'>
            <div className='container-fluid'>
                <Link className='navbar-brand fw-bold mx-2' to="/">E-commerce</Link>
                <button
                    className='navbar-toggler'
                    type='button'
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className='navbar-toggler-icon'></span>
                </button>
            </div>
            <div className='collapse navbar-collapse justify-content-end' id="navbarNav">
                <ul className='navbar-nav'>
                {
                    !isAuthenticated ? (
                        <>
                            <li className='nav-item'>
                                <Link className='nav-link' to="/login">Login</Link>
                            </li>
                            <li className='nav-item'>
                                <Link className='nav-link' to="/register">Register</Link>
                            </li>
                        </>
                    ) : user.isAdmin ? (
                        <>
                        <li className='nav-item'>
                            <Link className='nav-link' to="/admin">Admin Dashboard</Link>
                        </li>
                        <li className='nav-item'>
                            <Link className='nav-link' to="/admin/orders">Manage Orders</Link>
                        </li>
                        <li className='nav-item'>
                            <button className='btn btn-outline-danger' onClick={handleLogout}>Logout</button>
                        </li>
                        </>
                    ): (
                        <>
                        <li className='nav-item'>

                        <Link className='nav-link' to="/products">Products</Link>
                        </li>
                        <li className='nav-item'>
                        <Link className='nav-link' to="/add-product">add-product</Link>
                        </li>
                        <li className='nav-item'>

                        <Link className='nav-link' to="/orders">Orders</Link>
                        </li>
                        <li className='nav-item'>

                        <Link className='nav-link' to="/cart">Cart</Link>
                        </li>
                        <li className='nav-item'>

                        <button className='btn btn-outline-danger' onClick={handleLogout}>Logout</button>
                        </li>
                        </>
                    )
                }
                </ul>
            </div>
        </nav>
    )
}

export default Navbar;