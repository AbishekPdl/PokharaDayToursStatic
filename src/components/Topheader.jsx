import { React } from "react";
import { Link, useLocation } from "react-router-dom";

import { Phone, Search, Menu, X } from "lucide-react";
import Footer from "./Footer";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import logo from "/images/w.png";

function Topheader() {
  const location = useLocation();
  console.log(location.pathname);

  return (
    <>
      <header className="header" data-header>
        <div className="overlay" data-overlay></div>

        <div className="header-top">
          <div className="container">
            <a href="/" className="helpline-box">
              <div className="icon-box">
                <Phone size={20} />
              </div>

              <div className="wrapper">
                <p className="helpline-title">For Further Inquires :</p>
                <p className="helpline-number">+977 980666666</p>
              </div>
            </a>

            <a href="/" className="logo">
              <img src={logo} className="w-[250px]" alt="Pokahra logo" />
            </a>

            <div className="header-btn-group">
              <button className="search-btn" aria-label="Search">
                <Search size={20} />
              </button>

              <button
                className="nav-open-btn"
                aria-label="Open Menu"
                data-nav-open-btn
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        <div className="header-bottom">
          <div className="container ">
            <ul className="social-list mt-1.5">
              <li>
                <a href="/" className="social-link">
                  <FaFacebook size={20} />
                </a>
              </li>

              <li>
                <a href="/" className="social-link">
                  <FaTwitter size={20} />
                </a>
              </li>

              <li>
                <a href="/" className="social-link">
                  <FaYoutube size={20} />
                </a>
              </li>
            </ul>

            <nav className="navbar" data-navbar>
              <div className="navbar-top">
                <a href="/" className="logo">
                  <img src="./images/home/logo-blue.svg" alt="Tourly logo" />
                </a>

                <button
                  className="nav-close-btn"
                  aria-label="Close Menu"
                  data-nav-close-btn
                >
                  <X size={24} />
                </button>
              </div>

              <ul className="navbar-list">
                <li>
                  <Link
                    to="/"
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${
                        location.pathname === "/"
                          ? "text-[hsl(214,57%,51%)]"
                          : ""
                      }
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[50px]
                      ${
                        location.pathname === "/"
                          ? "after:w-[50px] text-[hsl(214,57%,51%)]"
                          : ""
                      }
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
                      ${
                        location.pathname === "/all-activities"
                          ? "text-[hsl(214,57%,51%)]"
                          : ""
                      }
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${
                        location.pathname === "/all-activities"
                          ? "after:w-[80px]"
                          : ""
                      }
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
                      ${
                        location.pathname === "/all-packages"
                          ? "text-[hsl(214,57%,51%)]"
                          : ""
                      }
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${
                        location.pathname === "/all-packages"
                          ? "after:w-[80px]"
                          : ""
                      }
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
                      ${
                        location.pathname === "/hotel"
                          ? "text-[hsl(214,57%,51%)]"
                          : ""
                      }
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
                      ${
                        location.pathname === "/about-us"
                          ? "text-[hsl(214,57%,51%)]"
                          : ""
                      }
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${
                        location.pathname === "/about-us"
                          ? "after:w-[80px]"
                          : ""
                      }
                    `}
                    data-nav-link
                  >
                    about us
                  </Link>
                </li>

                <li>
                  <Link
                    onClick={(e) => {
                      e.preventDefault();
                      const footer = document.getElementById("footer-contact");
                      if (footer) {
                        footer.scrollIntoView({
                          behavior: "smooth",
                          block: "end",
                        });
                      }
                    }}
                    className={`
                      uppercase px-5 py-[15px] font-tertiary text-[20px] text-white 
                      relative transition-all duration-300 hover:text-[hsl(214,57%,51%)]
                      ${
                        location.pathname === "/contact-us"
                          ? "text-[hsl(214,57%,51%)]"
                          : ""
                      }
                      after:content-[''] after:absolute after:left-0 after:bottom-2 
                      after:w-0 after:h-0.5 after:bg-[hsl(214,57%,51%)] after:transition-all after:duration-300
                      hover:after:w-[80px]
                      ${
                        location.pathname === "/contact-us"
                          ? "after:w-[80px]"
                          : ""
                      }
                    `}
                    data-nav-link
                  >
                    contact us
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default Topheader;
