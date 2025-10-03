import { useSelector, useDispatch } from 'react-redux';
import { Link, NavLink, useLocation } from 'react-router-dom'; // 1. Import useLocation
import { toast } from 'react-toastify';
import { useState, useEffect } from 'react';

function Navbar() {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const { items: cartItems } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation(); // 2. Get the current location
    const isHomePage = location.pathname === '/'; // Check if it's the homepage

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleLogout = () => {
        dispatch({ type: "LOGOUT" });
        toast.success("You have been logged out.");
    };

    const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    const navLinkStyles = ({ isActive }) => {
        return {
            fontWeight: isActive ? '600' : '400',
            borderBottom: isActive ? '2px solid var(--primary-color)' : 'none',
        };
    };
    
    const navbarStyles = `
      :root { --primary-color: #0d6efd; }
      .navbar {
          transition: background-color 0.4s ease-out, box-shadow 0.4s ease-out;
          padding: 1rem 0;
      }
      .navbar.scrolled {
          background-color: #ffffff;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      }
      .navbar .navbar-brand,
      .navbar .nav-link {
          color: #4a4a4aff;
      }
      .navbar.scrolled .navbar-brand,
      .navbar.scrolled .nav-link {
          color: #212529 !important;
      }
      .navbar.scrolled .navbar-toggler-icon {
          background-image: var(--bs-navbar-toggler-icon-bg);
      }
      .navbar-brand {
          font-size: 1.5rem;
      }
      .nav-link {
          transition: color 0.2s ease-in-out, border-bottom-color 0.2s ease-in-out;
          margin: 0 0.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid transparent;
      }
      .nav-link:hover {
          color: var(--primary-color) !important;
          border-bottom-color: var(--primary-color);
      }
      .cart-icon {
          position: relative;
          font-size: 1.5rem;
      }
      .cart-badge {
          position: absolute;
          top: -5px;
          right: -10px;
          font-size: 0.7rem;
          padding: 0.2em 0.5em;
      }
    `;

    return (
        <>
            <style>{navbarStyles}</style>
            {/* 3. Update the className logic here */}
            <nav className={`navbar navbar-expand-lg fixed-top ${isScrolled || !isHomePage ? 'scrolled navbar-light' : 'navbar-dark'}`}>
                <div className='container'>
                    <Link className='navbar-brand fw-bold' to="/">E-Commerce</Link>
                    <button
                        className='navbar-toggler'
                        type='button'
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className='navbar-toggler-icon'></span>
                    </button>
                    <div className='collapse navbar-collapse' id="navbarNav">
                        <ul className='navbar-nav mx-auto'>
                            {isAuthenticated && !user.isAdmin && (
                                <>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link' to="/products" style={navLinkStyles}>Products</NavLink>
                                    </li>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link' to="/orders" style={navLinkStyles}>Orders</NavLink>
                                    </li>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link' to="/add-product" style={navLinkStyles}>Add Product</NavLink>
                                    </li>
                                </>
                            )}
                            {isAuthenticated && user.isAdmin && (
                                <>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link' to="/admin" style={navLinkStyles}>Dashboard</NavLink>
                                    </li>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link' to="/admin/orders" style={navLinkStyles}>Manage Orders</NavLink>
                                    </li>
                                </>
                            )}
                        </ul>
                        <ul className='navbar-nav align-items-center'>
                            {!isAuthenticated ? (
                                <>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link' to="/login">Login</NavLink>
                                    </li>
                                    <li className='nav-item'>
                                        <Link className='btn btn-primary ms-2' to="/register">Register</Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li className='nav-item'>
                                        <NavLink className='nav-link cart-icon' to="/cart">
                                            <i className="bi bi-cart"></i>
                                            {cartItemCount > 0 && (
                                                <span className="badge rounded-pill bg-danger cart-badge">{cartItemCount}</span>
                                            )}
                                        </NavLink>
                                    </li>
                                    <li className='nav-item ms-3'>
                                        <button className='btn btn-outline-danger btn-sm' onClick={handleLogout}>Logout</button>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;