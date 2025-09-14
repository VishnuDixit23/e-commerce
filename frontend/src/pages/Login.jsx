import { useState } from "react";
import { useDispatch } from "react-redux";
//import { Login } from "../actions/authActions";
import axios from "axios";
import BASE_URL from "../config/BASE_URL";
import { toast } from "react-toastify";

function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();

    async function handleSubmit(e){
        e.preventDefault();
        console.log("In Handle LOGIN")
        try {
            const res = await axios.post(`${BASE_URL}/auth/login`, { email, password });
            dispatch({
                type: "LOGIN_SUCCESS",
                payload: res.data,
            });
            toast.success("Login successfull...!");
        } catch (error) {
            console.log(error.response.data);
            toast.error(error.response.data.message);

        }
    }

    return(
        <div className="container d-flex justify-content-center align-items-center mt-5">
            <div className="card shadow-lg p-4 border-0 rounded-3" style={{
                maxWidth: "500px", width: "100%"
            }}>
                <h1 className="text-center mb-4 text-primary">Login Page</h1>
                <form onSubmit={handleSubmit}>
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
                    <div  className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <input 
                            type="password" 
                            className="form-control"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button className="btn btn-success w-100" type="submit">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login;