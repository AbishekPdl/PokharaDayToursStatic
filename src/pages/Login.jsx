import React, { useState } from 'react';
import '../assets/css/login.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {

  // const [id, setUserId]= useState("");
  const [name, setUserName]= useState("");
  const [email, setUserEmail]= useState("");
  const [password, setUserPassword]= useState("");

  const [loginEmail, setLoginEmail]= useState("");
  const [loginPassword, setLoginPassword]= useState("");

  async function save(event)
  {
    event.preventDefault();
  try
      {
        await axios.post("http://localhost:8086/api/v1/users/save",
       
      {
      
      userName: name,
      userEmail : email,
      userPassword : password
      
      });
        alert("User Registation Successfully");
        // setUserId("");
        setUserName("");
        setUserEmail("");
        setUserPassword("");
      
      
      }
  catch(err)
      {
        alert("User Registation Failed");
      }
 }




 async function userLogin(event)
  {
    event.preventDefault();
  try
      {
        await axios.post("http://localhost:8086/api/v1/users/login",
       
      {
      
      userEmail : loginEmail,
      userPassword : loginPassword
      
      });

      alert("User Login Successfully");
      navigate("/"); 
      setLoginEmail("");
      setLoginPassword("");
      
      
      }
  catch(err)
      {
        alert("User login Failed");
      }
 }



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
      
        <form onSubmit={save}>
          <h1>Create Account</h1>
          <div className="social-icons">
            <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-github"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
            <i id="crosss" className="fa-solid fa-circle-xmark" onClick={redirctHome}></i>

          </div>
          <span>or use your email for registration</span>
          <input type="text" placeholder="Name" 

          value={name}
          onChange={(event)=>{
            setUserName(event.target.value)
          }} required

          />
          <input type="email" placeholder="Email" 
            value={email}
            onChange={(event)=>{
              setUserEmail(event.target.value)
            }}
            required
          />
          <input type="password" placeholder="Password" 
            value={password}
            onChange={(event)=>{
              setUserPassword(event.target.value)

            }}

          required

          />
          <button type='submit'>Sign Up</button>
        </form>
      </div>

      <div className="form-lcontainer sign-in">
        <form onSubmit={userLogin}>
          <h1>Sign In</h1>
          <div className="social-icons">
            <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-github"></i></a>
            <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
            <i id="cross" className="fa-solid fa-circle-xmark" onClick={redirctHome}></i>

          </div>
          <span>or use your email password</span>

          <input type="email" placeholder="Email" 
          value={loginEmail}
            onChange={(event) => setLoginEmail(event.target.value)}
            required
          />

          <input type="password" placeholder="Password" 
            value={loginPassword}
            onChange={(event) => setLoginPassword(event.target.value)}
            required          
          />
          <a href="/">Forget Your Password?</a>
          <button type='submit'>Sign In</button>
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
