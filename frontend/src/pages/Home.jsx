import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Home(){
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    return(
        <div className="container text-center mt-5">
            <div className="card shadow-lg p-4 border-0 rounded-3">
                <h2 className="mb-4 fw-bold text-primary">Welcome to E-Commerce</h2>
                {isAuthenticated ? (
                    <p className="lead">Welcome, {user.name}! <Link className="btn btn-outline-success" to="/products">Shop now</Link></p>
                ) : (
                    <p className="lead">Please <Link className="btn btn-outline-primary" to="/login">login</Link> or <Link className="btn btn-outline-success" to="/register">register</Link> to start shopping</p>
                )}
            </div>
        </div>
    )
}

export default Home;