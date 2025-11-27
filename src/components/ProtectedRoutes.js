import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function ProtectedRoutes({role,children}){
  const {user,isLoggedIn}=useAuth()
// If not logged in → redirect to login
  if(!isLoggedIn){
    return <Navigate to= "/login"/>
  }
  // If a role is required (author/admin) and user's role doesn't match → redirect
  if (role && user?.role !==role){
    return <Navigate to ="/"/>
  }

  return children;
}
