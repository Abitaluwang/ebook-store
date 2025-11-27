import React, { use } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Register(){
    const [name,setName]=useState("");
        const [email,setEmail]= useState("");
        const [password,setPassword]=useState("")   ;
        const [error,setError]=useState("");
        const [confirm,setConfirm]=useState("");
        const [success,setSuccess]=useState("");
        const navigate = useNavigate();

        const handleSubmit=async(e)=>{
            e.preventDefault();
            setError("");
            setSuccess("");

            if(!name ||!email ||!password ||!confirm){
                setError("please fill all fields")
                return;
            }
            if(!password===confirm){
                    setError("password do not match")
                    return;
            }
            try{

                const res=await axios.post("https://localhost:3000/api/auth/register",{
                    name,email,password
                })

                setSuccess("registration successful!! you can now login");
                setTimeout(()=>{ navigate("/login")},2000);      

            }catch(err){
                setError(err.response?.data?.message ||"registration failed")
            }

        }
        return(

            <div style={{ padding:"2rem" }}>

            <h2>Create Account</h2>

            {error && <p style={{color:"red"}}>{error}</p>}
            {success && <p style={{color:"green"}}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                    type="text"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}/>
                </div>

                <div style={{marginTop:"1rem"}}>
                        <label>Email:</label>
                        <input 
                        type="email"
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}/>
                </div>

                <div style={{marginTop:"1rem"}}>
            <label>Password:</label>
            <input 
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}/>
            </div>
            <div style={{marginTop:"1rem"}}>
                <label>Confirm Password:</label>
                <input 
                type="password"
                value={confirm}
                onChange={(e)=> setConfirm(e.target.value)}/>

            </div>

               <button type="submit">Register</button> 
            </form>
            </div>
               
        )
   
}