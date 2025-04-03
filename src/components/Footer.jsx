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
} from "react-icons/fa";
import l from "/images/logo.png";
import { motion } from "framer-motion";
import { fadeIn } from "../varient";

function Footer() {
  return (
    <motion.div
      id="footer-contact"
      variants={fadeIn("up", 0.3)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <footer className="pt-16 pb-8 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeIn("left", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12"
          >
            <motion.div
              variants={fadeIn("left", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="md:col-span-5 flex flex-col items-center md:items-start"
            >
              <motion.a
                variants={fadeIn("right", 0.4)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                href="/"
                className="mb-3 transform hover:scale-105 transition duration-300"
              >
                <img
                  src={l}
                  alt="Pokhara Tours logo"
                  className="h-32 w-auto object-contain"
                />
              </motion.a>

              <motion.p
                variants={fadeIn("right", 0.4)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                className="text-gray-700 text-lg text-center md:text-left mb-6 max-w-md"
              >
                Discover the beauty of Pokhara with our tailored travel
                packages, offering unforgettable experiences for everyone.
              </motion.p>

              {/* Social Media Icons */}
              <motion.div
                variants={fadeIn("down", 0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className="flex space-x-5 mt-2"
              >
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                  aria-label="Facebook"
                >
                  <FaFacebook size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                  aria-label="Instagram"
                >
                  <FaInstagram size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                  aria-label="Twitter"
                >
                  <FaTwitter size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                  aria-label="YouTube"
                >
                  <FaYoutube size={24} />
                </a>
              </motion.div>
            </motion.div>

            {/* Contact Column */}
            <motion.div
              variants={fadeIn("right", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="md:col-span-3"
            >
              <h4 className="text-xl font-semibold mb-6 relative after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-[#3B79C9] pb-3">
                Contact Us
              </h4>
              <p className="text-gray-700 mb-6">
                Feel free to contact us for any inquiries!
              </p>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <div className="text-[#3B79C9] flex-shrink-0">
                    <FaPhoneAlt size={20} />
                  </div>
                  <a
                    href="tel:+01123456790"
                    className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                  >
                    +977-980560000
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="text-[#3B79C9] flex-shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <a
                    href="mailto:info@pokharadaytours.com"
                    className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                  >
                    info@pokharadaytours.com
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="text-[#3B79C9] flex-shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <address className="text-gray-700 not-italic hover:text-[#3B79C9] transition duration-300 cursor-pointer">
                    Pokhara Lakeside, Nepal
                  </address>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="text-[#3B79C9] flex-shrink-0">
                    <FaClock size={20} />
                  </div>
                  <span className="text-gray-700 hover:text-[#3B79C9] transition duration-300 cursor-pointer">
                    8:00 AM - 8:00 PM (Daily)
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Newsletter Column */}
            <motion.div
              variants={fadeIn("up", 0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              className="md:col-span-4"
            >
              <h4 className="text-xl font-semibold mb-6 relative after:absolute after:bottom-0 after:left-0 after:w-16 after:h-1 after:bg-[#3B79C9] pb-3">
                Newsletter
              </h4>
              <p className="text-gray-700 mb-6">
                Subscribe to our newsletter for updates & special offers!
              </p>
              <form className="mb-8">
                <div className="flex flex-col space-y-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3B79C9]"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-[#3B79C9] hover:bg-[#2D5FA3] text-white py-3 px-6 rounded-lg transition duration-300 font-medium"
                  >
                    Subscribe
                  </button>
                </div>
              </form>

              {/* Quick Links */}
              <h5 className="font-semibold text-lg mb-4">Quick Links</h5>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                <a
                  href="/about"
                  className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                >
                  About Us
                </a>
                <a
                  href="/tours"
                  className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                >
                  Our Tours
                </a>
                <a
                  href="/packages"
                  className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                >
                  Packages
                </a>
                <a
                  href="/gallery"
                  className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                >
                  Gallery
                </a>
                <a
                  href="/blog"
                  className="text-gray-700 hover:text-[#3B79C9]transition duration-300"
                >
                  Travel Blog
                </a>
                <a
                  href="/contact"
                  className="text-gray-700 hover:text-[#3B79C9] transition duration-300"
                >
                  Contact
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="container mx-auto px-4 mt-16">
          <hr className="border-gray-200 mb-8" />
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 mb-4 md:mb-0 text-center md:text-left">
              &copy; 2025{" "}
              <a
                href="/"
                className="text-[#3B79C9] hover:text-[#3B79C9]transition duration-300"
              >
                Pokhara Day Tours and Travels
              </a>
              . All rights reserved
            </p>
            <ul className="flex flex-wrap justify-center space-x-8">
              <li>
                <a
                  href="/privacy"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="text-gray-600 hover:text-[#3B79C9] transition duration-300"
                >
                  FAQ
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
