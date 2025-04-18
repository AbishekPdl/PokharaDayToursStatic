import { React, useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import logo from "/images/w.png";
import { gsap } from "gsap"; // Import GSAP

function Topheader() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    // Cleanup function
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  // GSAP Animation for Mobile Menu
  useEffect(() => {
    const menu = document.querySelector(".mobile-menu");
    const overlay = document.querySelector(".overlay");

    if (!menu || !overlay) return;

    if (isMenuOpen) {
      // Animate the menu in
      gsap.to(menu, {
        y: 0,
        opacity: 1,
        duration: 0.2,
        ease: "power3.out",
      });
      gsap.to(overlay, {
        opacity: 1,
        duration: 0.2,
        ease: "power3.out",
        pointerEvents: "auto", // Enable pointer events when visible
      });
    } else {
      // Animate the menu out
      gsap.to(menu, {
        y: "100%",
        opacity: 0,
        duration: 0.2,
        ease: "power3.in",
      });
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.2,
        ease: "power3.in",
        pointerEvents: "none", // Disable pointer events when hidden
      });
    }
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="header" data-header>
        {/* Overlay - Only visible on mobile/tablet */}
        <div
          className="overlay fixed inset-0 bg-black/50 z-30 opacity-0 pointer-events-none transition-opacity duration-300"
          data-overlay
        ></div>

        {/* Header Top Section */}
        <div className="header-top">
          <div className="container flex justify-between items-center">
            <a href="/" className="helpline-box flex items-center">
              <div className="icon-box">
                <Phone size={20} />
              </div>
              <div className="wrapper ml-2">
                <p className="helpline-title">For Further Inquires :</p>
                <p className="helpline-number">+977 980666666</p>
              </div>
            </a>
            <a href="/" className="logo">
              <img src={logo} className="w-[250px]" alt="Pokahra logo" />
            </a>
            <div className="header-btn-group">
              <button
                className="nav-open-btn relative z-50 lg:hidden"
                aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                onClick={toggleMenu}
              >
                {isMenuOpen ? (
                  <X
                    size={24}
                    className="text-white transition-all duration-300"
                  />
                ) : (
                  <Menu size={24} className="transition-all duration-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Menu - Visible on screens up to lg breakpoint */}
        <div
          className={`mobile-menu fixed inset-0 z-40 bg-[hsl(214,57%,20%)] transform translate-y-full opacity-0 transition-all duration-500 ease-in-out lg:hidden flex flex-col`}
        >
          {/* Header Section */}
          <div className="flex justify-between items-center p-6 bg-[hsl(214,57%,15%)]">
            <a href="/" className="block">
              <img src={logo} className="w-40" alt="Pokahra logo" />
            </a>
            <button
              className="text-white text-xl"
              aria-label="Close Menu"
              onClick={toggleMenu}
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu Items */}
          <ul className="flex flex-col space-y-6 px-6 pt-8">
            <li>
              <Link
                to="/"
                className={`
                  uppercase text-xl font-semibold text-white flex items-center
                  transition-all duration-300 hover:text-[hsl(214,57%,51%)] hover:translate-x-2
                  ${location.pathname === "/" ? "text-[hsl(214,57%,51%)]" : ""}
                `}
                onClick={toggleMenu}
              >
                <span className="mr-3">{location.pathname === "/" && "•"}</span>
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/all-activities"
                className={`
                  uppercase text-xl font-semibold text-white flex items-center
                  transition-all duration-300 hover:text-[hsl(214,57%,51%)] hover:translate-x-2
                  ${
                    location.pathname === "/all-activities"
                      ? "text-[hsl(214,57%,51%)]"
                      : ""
                  }
                `}
                onClick={toggleMenu}
              >
                <span className="mr-3">
                  {location.pathname === "/all-activities" && "•"}
                </span>
                Activities
              </Link>
            </li>
            <li>
              <Link
                to="/all-packages"
                className={`
                  uppercase text-xl font-semibold text-white flex items-center
                  transition-all duration-300 hover:text-[hsl(214,57%,51%)] hover:translate-x-2
                  ${
                    location.pathname === "/all-packages"
                      ? "text-[hsl(214,57%,51%)]"
                      : ""
                  }
                `}
                onClick={toggleMenu}
              >
                <span className="mr-3">
                  {location.pathname === "/all-packages" && "•"}
                </span>
                Packages
              </Link>
            </li>
            <li>
              <Link
                to="/hotel"
                className={`
                  uppercase text-xl font-semibold text-white flex items-center
                  transition-all duration-300 hover:text-[hsl(214,57%,51%)] hover:translate-x-2
                  ${
                    location.pathname === "/hotel"
                      ? "text-[hsl(214,57%,51%)]"
                      : ""
                  }
                `}
                onClick={toggleMenu}
              >
                <span className="mr-3">
                  {location.pathname === "/hotel" && "•"}
                </span>
                Hotel
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                className={`
                  uppercase text-xl font-semibold text-white flex items-center
                  transition-all duration-300 hover:text-[hsl(214,57%,51%)] hover:translate-x-2
                  ${
                    location.pathname === "/about-us"
                      ? "text-[hsl(214,57%,51%)]"
                      : ""
                  }
                `}
                onClick={toggleMenu}
              >
                <span className="mr-3">
                  {location.pathname === "/about-us" && "•"}
                </span>
                About Us
              </Link>
            </li>
            <li>
              <Link
                onClick={(e) => {
                  e.preventDefault();
                  toggleMenu();
                  const footer = document.getElementById("footer-contact");
                  if (footer) {
                    footer.scrollIntoView({
                      behavior: "smooth",
                      block: "end",
                    });
                  }
                }}
                className={`
                  uppercase text-xl font-semibold text-white flex items-center
                  transition-all duration-300 hover:text-[hsl(214,57%,51%)] hover:translate-x-2
                  ${
                    location.pathname === "/contact-us"
                      ? "text-[hsl(214,57%,51%)]"
                      : ""
                  }
                `}
              >
                <span className="mr-3">
                  {location.pathname === "/contact-us" && "•"}
                </span>
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Social Media Links */}
          <div className="mt-auto px-6 pb-8">
            <p className="text-white/70 uppercase text-sm mb-4">Follow Us</p>
            <div className="flex space-x-6">
              <a
                href="/"
                className="text-white hover:text-[hsl(214,57%,51%)] transition-colors"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="/"
                className="text-white hover:text-[hsl(214,57%,51%)] transition-colors"
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="/"
                className="text-white hover:text-[hsl(214,57%,51%)] transition-colors"
              >
                <FaYoutube size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Desktop Menu - Only visible on lg screens and above */}
        <nav className="navbar hidden lg:block" data-navbar>
          <div className="navbar-top">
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
      </header>
    </>
  );
}

export default Topheader;