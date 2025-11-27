import { createContext, use } from "react";
import { useState,useEffect,useContext } from "react";
const AuthContext = createContext();

export function AuthProvider({children}){
    const [user,setUser]=useState(null);
    const [token, setToken]= useState(null);

    const isTokenExpired=(jwt)=>{
        try{
            const payload = JSON.parse(atob(jwt.split(".")[1]))
            return payload.exp *1000<Date.now();
        } catch(e){
            return true; // if token is not valid, treat it as expired
        }};

        

    useEffect(()=>{
        const savedToken = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");

        if(savedToken&&savedUser){
            if(isTokenExpired(savedToken)){
                logout(); // Token expired, log out
                
            } else
            setToken(savedToken);
            setUser(JSON.parse(savedUser));
        }
    },[]);

    useEffect(()=>{
        if(!token) return;

        const payload = JSON.parse(atob(token.split(".")[1]))
        const expiryTime = payload.exp *1000 - Date.now();

        const timer = setTimeout(()=>{
            logout();
        },expiryTime);
        return()=> clearTimeout(timer)

    },[token]);

    //login function
    const login=({userData,jwtToken})=>{
        setUser(userData);
        setToken(jwtToken);

        localStorage.setItem("user",JSON.stringify(userData));
        localStorage.setItem("token",jwtToken);

        window.location.href="/"; // Redirect to home page after login
    }

    //logout function
    const logout=()=>{
        localStorage.removeItem("user");
        localStorage.removeItem("token");

        setUser(null);
        setToken(null);

        window.location.href="/login"
    }
const value={user,token,login,logout,isLoggedIn:!!user};
return<AuthContext.Provider value={value}>{children}</AuthContext.Provider>;


}

export const useAuth=()=>{
    return useContext(AuthContext);
}
export default AuthContext;