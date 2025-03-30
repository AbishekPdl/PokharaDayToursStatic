import { useContext } from "react";
import { useLocation } from "react-router-dom";
import SuperContextProvider from "../contexts/SuperContextProvider";
const PrivateRoute = ({ roles, children }) => {
    const { accessToken } = useContext(SuperContextProvider);
    const role = locaStorage.getItem('user')
    const location = useLocation();
    
  
    if (!accessToken) {
      return <Navigate to="/admin/login" state={{ from: location }} />;
    }
  
    // Check if user has ANY of the required roles
    if (!roles.some((role) => user.roles.includes(role))) {
      return <Navigate to="/unauthorized" />;
    }
  
    return children;
  };