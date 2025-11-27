import api from "../Api/AxiosInstance";

export const login =(email,password)=>
    api.post("/api/auth/login",{email,password})

export const register =(userData)=>
    api.post("/api/auth/register",userData)

export const logout =()=>{
    localStorage.removeItem("token");
}