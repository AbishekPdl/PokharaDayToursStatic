import React, { useState } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios'; 
import Bow from '/images/loginBow.svg'  
import { toast } from 'react-toastify';

function Login() {    
    const [loginEmail, setLoginEmail] = useState("");   
    const [loginPassword, setLoginPassword] = useState("");    
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function vendorLogin(event) {
        event.preventDefault();
        setIsLoading(true);
        try {
            const response = await axios.post("http://localhost:8086/api/super/admin/admin-login", {
                vendorEmail: loginEmail,
                vendorPassword: loginPassword
            });
            console.log(response);
            toast.success(`Vendor login Successfully`);
            navigate('/');
            setLoginEmail("");
            setLoginPassword("");
        } catch(err) {
            console.log(err);
            toast.error(`Vendor login Failed: ${err.message}`);
        } finally {
            setIsLoading(false);
        }
    }

    // async function vendorLogin(event) {
    //     event.preventDefault();
    //     setIsLoading(true);
    //     try {
    //         const response = await axios.post("http://localhost:8086/api/super/admin/admin-login", {
    //             vendorEmail: loginEmail,
    //             vendorPassword: loginPassword
    //         });
            
    //         // Extract tokens and user details from the response
    //         const { accessToken, refreshToken, vendorDetails } = response.data.data;
            
    //         // Store tokens in localStorage
    //         localStorage.setItem('accessToken', accessToken);
    //         localStorage.setItem('refreshToken', refreshToken);
            
    //         // Store user details
    //         localStorage.setItem('user', JSON.stringify(vendorDetails));
            
    //         console.log(response);
    //         toast.success(`Vendor login Successfully`);
    //         navigate('/');
    //         setLoginEmail("");
    //         setLoginPassword("");
    //     } catch(err) {
    //         console.log(err);
    //         toast.error(`Vendor login Failed: ${err.message}`);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // }

    const redirctHome = () => {
        navigate('/');
    };

    return (
        <div className={`lcontainer ${isLoading ? 'cursor-wait' : ''}`} id="lcontainer">
            <div className="form-lcontainer sign-up">
                <form onSubmit={vendorLogin}>
                    <h1>Admin Portal Login</h1>
                    <div className="social-icons">
                        <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
                        <a href="/" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
                        <a href="/" className="icon"><i className="fa-brands fa-github"></i></a>
                        <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
                        <i id="cross" className="fa-solid fa-circle-xmark" onClick={redirctHome}></i>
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
                    <button type='submit' disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Sign In'}
                    </button>
                </form>
            </div>
            
            <div className="form-lcontainer sign-in">
                <form onSubmit={vendorLogin}>
                    <h1>Admin Portal Login</h1>
                    <div className="social-icons">
                        <a href="/" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
                        <a href="/" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
                        <a href="/" className="icon"><i className="fa-brands fa-github"></i></a>
                        <a href="/" className="icon"><i className="fa-brands fa-linkedin-in"></i></a>
                        <i id="cross" className="fa-solid fa-circle-xmark" onClick={redirctHome}></i>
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
                    <button type='submit' disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Sign In'}
                    </button>
                </form>
            </div>
            
            <div className="toggle-lcontainer">
                <img
                    src={Bow}
                    alt="Decorative Bow"
                    className="bow-image"
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        zIndex: 1
                    }}
                />
            </div>
        </div>
    );
}

export default Login;