import React from 'react'
import { Link } from 'react-router-dom'
function Topheader() {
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
                  <a href="/" className="navbar-link" data-nav-link>home</a>
                </li>

                <li>
                  <a href="/" className="navbar-link" data-nav-link>destination</a>
                </li>

                <li>
                  <a href="/" className="navbar-link" data-nav-link>packages</a>
                </li>

                <li>
                  <a href="/" className="navbar-link" data-nav-link>gallery</a>
                </li>

                <li>
                  <a href="/" className="navbar-link" data-nav-link>about us</a>
                </li>

                <li>
                  <a href="/" className="navbar-link" data-nav-link>contact us</a>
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

