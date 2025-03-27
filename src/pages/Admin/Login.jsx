import React, { useState } from 'react';
import '../../assets/css/login.css';
import '../../assets/css/login.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


function Login() {
  // const [name, setVendorName]= useState("");
  // const [email, setVendorEmail]= useState("");
  // const [password, setVendorPassword]= useState("");
  // const [vendorType, setVendorType]= useState("hotel");
  const [loginEmail, setLoginEmail]= useState("");
  const [loginPassword, setLoginPassword]= useState("");

//   async function save(event)
//   {
//     event.preventDefault();
//   try
//       {
//         await axios.post("http://localhost:8086/api/v1/vendors/save",
       
//       {
      
//       vendorName: name,
//       vendorEmail : email,
//       vendorPassword : password,
//       vendorType: vendorType,
      
//       });
//         alert("vendor Registation Successfully");
//         setVendorName("");
//         setVendorEmail("");
//         setVendorPassword("");
//         setVendorType("hotel");
//       }
//   catch(err)
//       {
//         alert("vendor Registation Failed");
//       }
//  }

 async function vendorLogin(event)
  {
    event.preventDefault();
  try
      {
        await axios.post("http://localhost:8086/api/v1/vendors/login",
       
      {
      
      vendorEmail : loginEmail,
      vendorPassword : loginPassword
      
      });

      alert("vendor Login Successfully");
      navigate("/"); 
      setLoginEmail("");
      setLoginPassword("");
      setVendorType("hotel");
      
      }
  catch(err)
      {
        alert("vendor login Failed");
      }
 }

  const [isSignUpActive, setIsSignUpActive] = useState(false);
  const navigate = useNavigate(); 

  const handleSignUpClick = () => {
    setIsSignUpActive(true);
  };

  const handleSignInClick = () => {
    setIsSignUpActive(false);
  };
  const redirctHome = () => {
    navigate('/'); // Redirect to home page
  };

  const LoginForm = ()=>{
    return(
      <form onSubmit={vendorLogin}>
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
    );
  }


  return (
    <div className={`lcontainer ${isSignUpActive ? 'active' : ''}`} id="lcontainer">
      <div className="form-lcontainer sign-up">

      <LoginForm />
      </div>

      <div className="form-lcontainer sign-in">
      <LoginForm />
      </div>

      <div className="toggle-lcontainer">
        <div className="toggle">
          <div className="toggle-panel toggle-left">
            <h1>Welcome Admin!</h1>
            <p>Enter your personal details to use all of site features. Enter your credentials to access the admin dashboard</p>
            <button className="" onClick={handleSignInClick}>Once Again</button>
          </div>
          <div className="toggle-panel toggle-right">
            <h1>Hello, Admin!</h1>
            <p>Login to reach your dashboard. Login to access your management dashboard</p>
            <button className="" onClick={handleSignUpClick}>Swip Meeeee!!</button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Login;
