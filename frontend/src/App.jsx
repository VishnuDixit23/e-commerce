import './App.css';
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import AdminDashboard from './pages/AdminDashboard';
import ManageOrders from './pages/ManageOrders';
import AddProduct from './pages/AddProduct'; // Import the new AddProduct component
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';

function ProtectedRoute ({ children, isAdminRoute }){
  const { isAuthenticated, user } = useSelector((state)=> state.auth)
  if(!isAuthenticated){
    return <Navigate to="/login"/>;
  }
  if(isAdminRoute && !user.isAdmin){
    return <Navigate to="/"/>;
  }
  return children;
};

function App() {
  const { isAuthenticated } = useSelector((state)=> state.auth);

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={!isAuthenticated ? <Login/> : <Navigate to='/'/>}/>
          <Route path='/register' element={!isAuthenticated ? <Register/> : <Navigate to='/'/>}/>
          <Route 
            path='/products' 
            element={
              <ProtectedRoute>
                <Products/>
              </ProtectedRoute>
            }
          />
          <Route 
            path='/cart' 
            element={
              <ProtectedRoute>
                <Cart/>
              </ProtectedRoute>
            }
          />
          <Route 
            path='/orders' 
            element={
              <ProtectedRoute>
                <Orders/>
              </ProtectedRoute>
            }
          />
          <Route 
            path='/admin' 
            element={
              <ProtectedRoute isAdminRoute>
                <AdminDashboard/>
              </ProtectedRoute>
            }
          />
          <Route 
            path='/admin/orders' 
            element={
              <ProtectedRoute isAdminRoute>
                <ManageOrders/>
              </ProtectedRoute>
            }
          />
          <Route 
            path='/add-product' 
            element={
              <ProtectedRoute>
                <AddProduct/>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
      <ToastContainer/>
    </>
  )
}

export default App;