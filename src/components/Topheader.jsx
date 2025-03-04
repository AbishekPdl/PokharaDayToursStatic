import {React, useState}  from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
function Topheader() {

const location = useLocation();
console.log(location.pathname)
  return (
    <>

      <header className="header" data-header>
        <div className="overlay" data-overlay></div>

        <div className="header-top">
          <div className="container">

            <a href="/" className="helpline-box">

              <div className="icon-box">
                <ion-icon name="call-outline"></ion-icon>
              </div>

              <div className="wrapper">
                <p className="helpline-title">For Further Inquires :</p>

                <p className="helpline-number">+977 980666666</p>
              </div>

            </a>

            <a href="/" className="logo">
              <img src="./images/w.png" className='w-[250px]' alt="Pokahra logo" />
            </a>

            <div className="header-btn-group">

              <button className="search-btn" aria-label="Search">
                <ion-icon name="search"></ion-icon>
              </button>

              <button className="nav-open-btn" aria-label="Open Menu" data-nav-open-btn>
                <ion-icon name="menu-outline"></ion-icon>
              </button>

            </div>

          </div>
        </div>

        <div className="header-bottom">
          <div className="container">

            <ul className="social-list">

              <li>
                <a href="/" className="social-link">
                  <ion-icon name="logo-facebook"></ion-icon>
                </a>
              </li>

              <li>
                <a href="/" className="social-link">
                  <ion-icon name="logo-twitter"></ion-icon>
                </a>
              </li>

              <li>
                <a href="/" className="social-link">
                  <ion-icon name="logo-youtube"></ion-icon>
                </a>
              </li>

            </ul>

            <nav className="navbar" data-navbar>

              <div className="navbar-top">

                <a href="/" className="logo">
                  <img src="./images/home/logo-blue.svg" alt="Tourly logo" />
                </a>

                <button className="nav-close-btn" aria-label="Close Menu" data-nav-close-btn>
                  <ion-icon name="close-outline"></ion-icon>
                </button>

              </div>

              <ul className="navbar-list">
                <li>
                  <Link
                    to="/"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${location.pathname === "/" ? "text-[hsl(214,57%,51%)]" : ""}
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[50px]
                      ${location.pathname === "/" ? "after:w-[50px]" : ""}
                    `}
                    data-nav-link
                  >
                    home
                  </Link>
                </li>

                <li>
                  <Link
                    to="/all-activities"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${location.pathname === "/all-activities" ? "text-[hsl(214,57%,51%)]" : ""}
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${location.pathname === "/all-activities" ? "after:w-[80px]" : ""}
                    `}
                    data-nav-link
                  >
                    activities
                  </Link>
                </li>

                <li>
                  <Link
                    to="/all-packages"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${location.pathname === "/all-packages" ? "text-[hsl(214,57%,51%)]" : ""}
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${location.pathname === "/all-packages" ? "after:w-[80px]" : ""}
                    `}
                    data-nav-link
                  >
                    packages
                  </Link>
                </li>

                <li>
                  <Link
                    to="/hotel"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${location.pathname === "/hotel" ? "text-[hsl(214,57%,51%)]" : ""}
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[50px]
                      ${location.pathname === "/hotel" ? "after:w-[50px]" : ""}
                    `}
                    data-nav-link
                  >
                    hotel
                  </Link>
                </li>

                <li>
                  <Link
                    to="/about-us"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${location.pathname === "/about-us" ? "text-[hsl(214,57%,51%)]" : ""}
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${location.pathname === "/about-us" ? "after:w-[80px]" : ""}
                    `}
                    data-nav-link
                  >
                    about us
                  </Link>
                </li>

                <li>
                  <Link
                    to="/contact-us"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${location.pathname === "/contact-us" ? "text-[hsl(214,57%,51%)]" : ""}
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${location.pathname === "/contact-us" ? "after:w-[80px]" : ""}
                    `}
                    data-nav-link
                  >
                    contact us
                  </Link>
                </li>
              </ul>

            </nav>
              <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </div>

      </header>

    </>
  )
}

export default Topheader

