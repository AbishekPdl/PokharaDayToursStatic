
import React from 'react'
import SuperAdminDashBoard from "./SuperAdminDashBoard";
import AdminDashBoard from './AdminDashboard';
export default function DashBoard() {
  const userDetails = JSON.parse(localStorage.getItem("user"));
  const userRole = userDetails?.role;

  if (userRole === "admin") {
    return <AdminDashBoard/>;
  } else {
    return <SuperAdminDashBoard/>;
  }
};
