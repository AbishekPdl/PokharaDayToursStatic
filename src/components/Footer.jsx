import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaClock,
  FaDirections,
  FaChevronUp,
  FaWhatsapp,
  FaViber,
} from "react-icons/fa";
import logo from "/images/logo.png";
import { motion } from "framer-motion";
import { fadeIn } from "../varient";
import { Link } from "react-router-dom";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  

  return (
    <motion.div
      id="footer-contact"
      variants={fadeIn("up", 0.3)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <footer className="pt-20 pb-8 border-t border-gray-200 bg-gradient-to-b from-white to-gray-100 relative">
        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg text-[#3B79C9] hover:text-white hover:bg-[#3B79C9] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3B79C9]"
          aria-label="Back to top"
        >
          <FaChevronUp size={20} />
        </button>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
            {/* Company Info Column */}
            <motion.div
              variants={fadeIn("left", 0.2)}
              className="md:col-span-4 flex flex-col items-center md:items-start"
            >
              <motion.a
                variants={fadeIn("right", 0.3)}
                href="/"
                className="mb-4 transform hover:scale-105 transition duration-300"
                aria-label="Pokhara Tours Home"
              >
                <img
                  src={logo}
                  alt="Pokhara Tours logo"
                  className="h-32 w-auto object-contain"
                />
              </motion.a>

              <motion.p
                variants={fadeIn("right", 0.4)}
                className="text-gray-700 text-lg text-center md:text-left mb-6 max-w-md"
              >
                Discover the beauty of Pokhara with our expertly crafted travel
                packages, offering unforgettable experiences for every explorer.
              </motion.p>

              {/* Newsletter Signup */}
              <motion.div
                variants={fadeIn("up", 0.5)}
                className="w-full max-w-md mb-6"
              >
                <h5 className="text-lg font-medium mb-3 text-gray-800">
                  Stay Updated
                </h5>
                <form className="flex">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="px-4 py-2 border border-gray-300 rounded-l-lg w-full focus:outline-none focus:ring-2 focus:ring-[#3B79C9] focus:border-transparent"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-[#3B79C9] text-white px-4 py-2 rounded-r-lg hover:bg-[#2D5FA3] transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3B79C9]"
                  >
                    Subscribe
                  </button>
                </form>
              </motion.div>

              {/* Social Media Icons */}
              <motion.div
                variants={fadeIn("down", 0.3)}
                className="flex flex-wrap gap-4 mt-2"
              >
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300 transform hover:scale-110"
                  aria-label="Facebook"
                >
                  <FaFacebook size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#E1306C] transition duration-300 transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <FaInstagram size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#1DA1F2] transition duration-300 transform hover:scale-110"
                  aria-label="Twitter"
                >
                  <FaTwitter size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#FF0000] transition duration-300 transform hover:scale-110"
                  aria-label="YouTube"
                >
                  <FaYoutube size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#25D366] transition duration-300 transform hover:scale-110"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#7360F2] transition duration-300 transform hover:scale-110"
                  aria-label="Viber"
                >
                  <FaViber size={24} />
                </a>
              </motion.div>
            </motion.div>

            {/* Quick Links Column */}
            <motion.div variants={fadeIn("up", 0.3)} className="md:col-span-2">
              <h4 className="text-xl font-semibold mb-6 relative after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-[#3B79C9] pb-3">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "Home", path: "/" },
                  { name: "About Us", path: "/about-us" },
                  { name: "Activities", path: "/all-activities" },
                  { name: "Packages", path: "/all-packages" },
                  { name: "Hotel", path: "/hotel" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      onClick={scrollToTop}
                      className="text-gray-700 hover:text-[#3B79C9] transition duration-300 flex items-center group"
                    >
                      <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        ›
                      </span>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Column */}
            <motion.div
              variants={fadeIn("right", 0.3)}
              className="md:col-span-3"
            >
              <h4 className="text-xl font-semibold mb-6 relative after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-[#3B79C9] pb-3">
                Contact Us
              </h4>
              <p className="text-gray-700 mb-6">
                We're here to assist you with any inquiries about our tours and
                services.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 group">
                  <div className="text-[#3B79C9] flex-shrink-0 mt-1 group-hover:text-[#2D5FA3] transition duration-300">
                    <FaPhoneAlt size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Call us at</p>
                    <a
                      href="tel:+977980560000"
                      className="text-gray-700 hover:text-[#3B79C9] transition duration-300 block"
                    >
                      +977-980560000
                    </a>
                    <a
                      href="tel:+977980560001"
                      className="text-gray-700 hover:text-[#3B79C9] transition duration-300 block"
                    >
                      +977-980560001
                    </a>
                  </div>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="text-[#3B79C9] flex-shrink-0 group-hover:text-[#2D5FA3] transition duration-300">
                    <FaEnvelope size={18} />
                  </div>
                  <a
                    href="mailto:info@pokharadaytours.com"
                    className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                  >
                    info@pokharadaytours.com
                  </a>
                </li>
                <li className="flex items-start space-x-3 group">
                  <div className="text-[#3B79C9] flex-shrink-0 mt-1 group-hover:text-[#2D5FA3] transition duration-300">
                    <FaMapMarkerAlt size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Find us at</p>
                    <address className="text-gray-700 not-italic">
                      Lakeside, Pokhara-6
                      <br />
                      Gandaki Province, Nepal
                    </address>
                  </div>
                </li>
                <li className="flex items-center space-x-3 group">
                  <div className="text-[#3B79C9] flex-shrink-0 group-hover:text-[#2D5FA3] transition duration-300">
                    <FaClock size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Open hours</p>
                    <span className="text-gray-700">
                      8:00 AM - 8:00 PM (Daily)
                    </span>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Location Column with Google Maps */}
            <motion.div variants={fadeIn("up", 0.3)} className="md:col-span-3">
              <h4 className="text-xl font-semibold mb-6 relative after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-[#3B79C9] pb-3">
                Our Location
              </h4>
              <div className="mb-6 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3516.1445588094!2d83.96426687534216!3d28.202920275902045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39959557d34e598d%3A0xd9c2228d6d1ba9fb!2sPokhara%20Day%20Tours%20and%20Travels!5e0!3m2!1sen!2snp!4v1743676824067!5m2!1sen!2snp"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pokhara Day Tours and Travels Location"
                  className="w-full"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="container mx-auto px-4 mt-16">
          <hr className="border-gray-200 mb-8" />
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 mb-4 md:mb-0 text-center md:text-left">
              &copy; {new Date().getFullYear()}{" "}
              <a
                href="#"
                className="text-[#3B79C9] hover:text-[#2D5FA3] transition duration-300"
              >
                Pokhara Day Tours and Travels
              </a>
              . All rights reserved
            </p>
            <ul className="flex flex-wrap justify-center gap-6">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}

export default Footer;
