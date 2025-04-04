import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Bow from "/images/loginBow.svg";
import { toast } from "react-toastify";
import api from "../../api/api";
import { StateContext } from "../../contexts/SuperContextProvider";


function Login() {
  const {setToken, token} = useContext(StateContext);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function vendorLogin(event) {
    event.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await api.post("/api/public/admin-login", {
        vendorEmail: loginEmail,
        vendorPassword: loginPassword
      });
      
      console.log("Login response:", response.data);
      
      if (response.data && response.data.status === true) {
        const { accessToken, refreshToken, vendorDetails } = response.data;
        
        setToken(accessToken);
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        
        localStorage.setItem('user', JSON.stringify(vendorDetails));
        
        toast.success(`Vendor login successful`);
        navigate('/admin');
        setLoginEmail("");
        setLoginPassword("");
      } else {
        if (response.data.message === "Your account is inactive. Please contact administrator.") {
          toast.error("Account inactive. Please contact administrator.");
        } else {
          toast.error("Invalid email or password");
        }
      }
    } catch(err) {
      console.error("Login error details:", err);
      
      if (err.response) {
        console.log("Error response data:", err.response.data);
        // Check for inactive account message in error response
        if (err.response.data.message === "Your account is inactive. Please contact administrator.") {
          toast.error("Account inactive. Please contact administrator.");
        } else {
          toast.error("Invalid email or password");
        }
      } else if (err.request) {
        toast.error("Server not responding. Please try again later.");
      } else {
        toast.error("Invalid email or password");
      }
    } finally {
      setIsLoading(false);
    }
  }
  const redirctHome = () => {
    navigate("/");
  };

  return (
    <div
      className={`lcontainer ${isLoading ? "cursor-wait" : ""}`}
      id="lcontainer"
    >
      <div className="form-lcontainer sign-up">
        <form onSubmit={vendorLogin}>
          <h1>Admin Portal Login</h1>
          <div className="social-icons">
            <a href="/" className="icon">
              <i className="fa-brands fa-google-plus-g"></i>
            </a>
            <a href="/" className="icon">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="/" className="icon">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="/" className="icon">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <i
              id="cross"
              className="fa-solid fa-circle-xmark"
              onClick={redirctHome}
            ></i>
          </div>
          <span>or use your email password</span>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={(event) => setLoginEmail(event.target.value)}
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(event) => setLoginPassword(event.target.value)}
            required
            disabled={isLoading}
          />
          <a href="/">Forget Your Password?</a>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Sign In"}
          </button>
        </form>
      </div>

      <div className="form-lcontainer sign-in">
        <form onSubmit={vendorLogin}>
          <h1>Admin Portal Login</h1>
          <div className="social-icons">
            <a href="/" className="icon">
              <i className="fa-brands fa-google-plus-g"></i>
            </a>
            <a href="/" className="icon">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="/" className="icon">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="/" className="icon">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <i
              id="cross"
              className="fa-solid fa-circle-xmark"
              onClick={redirctHome}
            ></i>
          </div>
          <span>or use your email password</span>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={(event) => setLoginEmail(event.target.value)}
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(event) => setLoginPassword(event.target.value)}
            required
            disabled={isLoading}
          />
          <a href="/">Forget Your Password?</a>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Sign In"}
          </button>
        </form>
      </div>

      <div className="toggle-lcontainer">
        <img
          src={Bow}
          alt="Decorative Bow"
          className="bow-image"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
            zIndex: 1,
          }}
        />
      </div>
    </div>
  );
}

export default Login;
