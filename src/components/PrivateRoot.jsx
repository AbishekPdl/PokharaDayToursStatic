import { useContext } from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom";
import { StateContext } from "../contexts/SuperContextProvider";

import React from "react";

export default function PrivateRoot({roles}) {
  const { token } = useContext(StateContext);
  const userString = localStorage.getItem('user');
  const ourRoles = JSON.parse(userString);
  const location = useLocation();
  
  console.log("Expected roles:", roles);
  console.log("User info:", ourRoles);
  
  if (!token) {
    return <Navigate to="/admin/login" state={{ from: location }} />;
  }
  
  // Convert roles to array if it's not already
  const rolesArray = Array.isArray(roles) ? roles : [roles];
  
  // Debug the actual comparison
  const userRole = ourRoles.role;
  console.log("User role:", userRole);
  console.log("Checking against roles:", rolesArray);
  const hasPermission = rolesArray.includes(userRole);
  console.log("Has permission:", hasPermission);
  
  // Check if user has the required role
  if (!hasPermission) {
    return <Navigate to="/unauthorized" />;
  }
  
  return <Outlet />;
}
