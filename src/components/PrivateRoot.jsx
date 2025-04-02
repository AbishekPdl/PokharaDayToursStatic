import { useContext } from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom";
import { StateContext } from "../contexts/SuperContextProvider";

import React from "react";

export default function PrivateRoot({roles}) {
  const { token, pageReload } = useContext(StateContext);
  const userString = localStorage.getItem('user');
  const ourRoles = JSON.parse(userString);
  const location = useLocation();
  
  console.log("Expected roles:", roles);
  console.log("User info:", ourRoles);
  
  if (pageReload) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-75 z-50">
        <div className="flex items-center space-x-3">
          <svg className="animate-spin h-8 w-8 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-red-500 text-lg font-medium">Reloading...</span>
        </div>
      </div>
    )
  }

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
