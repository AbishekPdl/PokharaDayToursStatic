import React from "react";
import { Navigate } from "react-router-dom";
export default function ReverseAuth({ children }) {
  const accessToken = localStorage.getItem("accessToken");

  if (accessToken) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}
