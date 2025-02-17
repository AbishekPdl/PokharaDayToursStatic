import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Importing the icons

function Footer() {
    return (
        <div className=''>
            <footer className="footer">

                <div className="footer-top">
                    <div className="container">

                        <div className="footer-brand">

                            <a href="/" className="logo">
                                <img src="./assets/images/logo.svg" alt="Pokhara Tours logo"/>
                            </a>

                            <p className="footer-text">
                                Discover the beauty of Pokhara with our tailored travel packages, offering unforgettable experiences for everyone.
                            </p>

                        </div>

                        <div className="footer-contact ">

                            <h4 className="contact-title text-xl md:text-2xl ">Contact Us</h4>

                            <p className="contact-text text-lg md:text-xl">
                                Feel free to contact us for any inquiries!
                            </p>

                            <ul>

                                <li className="contact-item text-lg md:text-xl flex items-center space-x-2">
                                    <FaPhoneAlt size={30} className="hover:text-blue-500 transition duration-300 ease-in-out"/> 
                                    <a href="tel:+01123456790" className="contact-link">+01 (123) 4567 90</a>
                                </li>

                                <li className="contact-item text-lg md:text-xl flex items-center space-x-2">
                                    <FaEnvelope size={30} className="hover:text-blue-500 transition duration-300 ease-in-out"/> 
                                    <a href="mailto:info.pokharadaytours.com" className="contact-link">info.pokharadaytours.com</a>
                                </li>

                                <li className="contact-item text-lg md:text-xl flex items-center space-x-2">
                                    <FaMapMarkerAlt size={30} className="hover:text-blue-500 transition duration-300 ease-in-out"/> 
                                    <address>Pokahara lakeside, Nepal</address>
                                </li>

                            </ul>

                        </div>

                        <div className="footer-form">

                            <p className="form-text text-lg md:text-xl">
                                Subscribe to our newsletter for updates & news!
                            </p>

                            <form action="" className="form-wrapper">
                                <input type="email" name="email" className="input-field" placeholder="Enter Your Email" required/>

                                <button type="submit" className="btn btn-secondary">Subscribe</button>
                            </form>

                        </div>

                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="container">

                        <p className="copyright text-lg md:text-xl">
                            &copy; 2025 <a href="/">Pokhara Day Tours and Travels</a>. All rights reserved
                        </p>

                        <ul className="footer-bottom-list">

                            <li className="text-lg md:text-xl">
                                <a href="/" className="footer-bottom-link">Privacy Policy</a>
                            </li>

                            <li className="text-lg md:text-xl">
                                <a href="/" className="footer-bottom-link">Terms & Conditions</a>
                            </li>

                            <li className="text-lg md:text-xl">
                                <a href="/" className="footer-bottom-link">FAQ</a>
                            </li>

                        </ul>

                    </div>
                </div>

            </footer>
        </div>
    );
}

export default Footer;
