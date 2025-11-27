import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AdminLogin(){
    const [email,setEmail]=useState("") ;
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");
    const navigate=useNavigate();

    const handleSubmit=async(e)=>{
        e.preventDefault();
        setError("");

        if(!email ||!password){
            setError("please fill all fields")
            return;
        }

        try{
            // Make API call to authenticate admin
            const res=await axios.post("https://localhost:3000/api/auth/admin/login",
                {email,password} );
            //store jwt+admin info
            localStorage.setItem("token",res.data.token)
            localStorage.setItem("user",JSON.stringify(res.data.user))

            window.dispatchEvent(new Event("userChanged"))
            // Redirect to admin dashboard
            navigate("/admin/dashboard");
        }catch(err){
            setError(err.response?.data?.message || "Login failed")
            }
        }
    return(
        <div style={{}}>
            <h2>Admin Login</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div style={{ marginTop: "1rem" }}>
                    <label>Password: </label>
                    <input
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit" style={{ marginTop: "1rem" }}>
                    Login
                </button>
            </form>
        </div>
    )
    }
