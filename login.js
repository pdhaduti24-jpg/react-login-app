import React, { useState } from "react";
//impoer , { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    //const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if(email === "admin@gmail.com" && password === "123") {
            setMessage("Login successfull!");
            //setTimeout(() => {
                //navigate("/home");
           // } //1000);
         } else {
                    setMessage("Invalid email or password");
                
                }
            
        };
        return (
            <div className="login-container">
                <h2>login page</h2>
                <form onSubmit={handleSubmit} className="login-form">
                    <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />
                    <input 
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)}
                    required />
                    <button type="submit">Login</button>
                </form>
                <p className="message">{message}</p>
            </div>
        );
    }

    export default Login;