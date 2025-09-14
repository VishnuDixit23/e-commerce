import { useState } from "react";
import { useDispatch } from "react-redux";
//import { register } from "../actions/authActions";
import axios from "axios";
import BASE_URL from "../config/BASE_URL";
import { toast } from "react-toastify";

function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();

    async function handleSubmit(e){
        e.preventDefault();
        //await register(name, email, password);
        try {
            const res = await axios.post(`${BASE_URL}/auth/register`, { name, email, password });
            dispatch({
                type: "REGISTER_SUCCESS",
                payload: res.data,
            });
            toast.success("User registration done, navigated to home page.")
        } catch (error) {
            console.log(error.response.data);
            toast.error(error.response.data.message)
        }
    }

    return(
        <div className="container d-flex justify-content-center align-items-center mt-5">
            <div className="card shadow-lg p-4 border-0 rounded-3" style={{
                maxWidth: "500px", width: "100%"
            }}>
                <h1 className="text-center mb-4 text-primary">Register Page</h1>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Name</label>
                        <input 
                            type="text" 
                            className="form-control"
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input 
                            type="email" 
                            className="form-control"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <input 
                            type="password" 
                            className="form-control"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button className="btn btn-primary w-100" type="submit">Register</button>
                </form>
            </div>
        </div>
    )
}

export default Register;