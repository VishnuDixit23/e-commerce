import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import BASE_URL from "../config/BASE_URL";
import { toast } from "react-toastify";

function Register() {
    // Streamlined state for better management
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Validation for the existing fields
    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required.";
        if (!formData.email) {
            newErrors.email = "Email is required.";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email address is invalid.";
        }
        if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters long.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        try {
            const { name, email, password } = formData;
            const res = await axios.post(`${BASE_URL}/auth/register`, { name, email, password });
            dispatch({
                type: "REGISTER_SUCCESS",
                payload: res.data,
            });
            toast.success("Registration successful! Welcome!");
            navigate("/"); // Navigate to home page on success
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <div className="card shadow-lg p-4 p-md-5 border-0 rounded-4" style={{ maxWidth: "500px", width: "100%" }}>
                <h2 className="text-center mb-4 text-primary fw-bold">Create an Account</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Name</label>
                        <input
                            type="text"
                            name="name"
                            className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`}
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                        />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input
                            type="email"
                            name="email"
                            className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    <div className="mb-4 position-relative">
                        <label className="form-label fw-semibold">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="At least 6 characters"
                        />
                        <span onClick={() => setShowPassword(!showPassword)} className="position-absolute end-0 top-50 translate-middle-y me-3" style={{ cursor: 'pointer', paddingTop: '10px' }}>
                            <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                        </span>
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>
                    <div className="d-grid">
                        <button className="btn btn-primary btn-lg" type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                    <span className="ms-2">Creating Account...</span>
                                </>
                            ) : 'Create Account'}
                        </button>
                    </div>
                </form>
                <p className="text-center mt-4 text-muted">
                    Already have an account? <Link to="/login">Log In</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;