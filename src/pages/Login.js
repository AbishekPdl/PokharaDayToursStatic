import React, { useState } from 'react';
import '../assets/css/login.css';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [isSignUpActive, setIsSignUpActive] = useState(false);
  const navigate = useNavigate(); // Initialize navigate

  const handleSignUpClick = () => {
    setIsSignUpActive(true);
  };

  const handleSignInClick = () => {
    setIsSignUpActive(false);
  };
  const redirctHome = () => {
    navigate('/'); // Redirect to home page
  };
  return (
    <div className={`lcontainer ${isSignUpActive ? 'active' : ''}`} id="lcontainer">
      <div className="form-lcontainer sign-up">
      
        <form>
          <h1>Create Account</h1>
          <div className="social-icons">
            <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-github"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
            <i id="crosss" className="fa-solid fa-circle-xmark" onClick={redirctHome}></i>

          </div>
          <span>or use your email for registration</span>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button>Sign Up</button>
        </form>
      </div>

      <div className="form-lcontainer sign-in">
        <form>
          <h1>Sign In</h1>
          <div className="social-icons">
            <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-github"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
            <i id="cross" className="fa-solid fa-circle-xmark" onClick={redirctHome}></i>

          </div>
          <span>or use your email password</span>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <a href="/">Forget Your Password?</a>
          <button>Sign In</button>
        </form>
      </div>

      <div className="toggle-lcontainer">
        <div className="toggle">
          <div className="toggle-panel toggle-left">
            <h1>Welcome Back!</h1>
            <p>Enter your personal details to use all of site features</p>
            <button className="hidden" onClick={handleSignInClick}>Sign In</button>
          </div>
          <div className="toggle-panel toggle-right">
            <h1>Hello, Friend!</h1>
            <p>Register with your personal details to use all of site features</p>
            <button className="hidden" onClick={handleSignUpClick}>Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
