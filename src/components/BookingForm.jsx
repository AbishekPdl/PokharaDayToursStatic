import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaUsers,
  FaCalendarAlt,
  FaGlobe,
  FaCar,
  FaCommentAlt,
  FaTicketAlt,
  FaArrowRight,
  FaExclamationTriangle,
} from "react-icons/fa";
import { itemVariants, formVariants } from "../varient";
import { MdClose } from "react-icons/md";
import CryptoJS from "crypto-js";
import { v4 as uuidv4 } from "uuid";
import { StateContext } from "../contexts/SuperContextProvider";
const BookingForm = ({
  showBookingForm,
  setShowBookingForm,
  price,
  duration,
  title,
  id,
}) => {
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [proceedToPayment, setProceedToPayment] = useState(false);
  const [esewaFormData, setEsewaFormData] = useState(null);
  const { formData, setFormData } = useContext(StateContext);
  console.log(id);

  const countries = [
    "Afghanistan",
    "Albania",
    "Algeria",
    "Andorra",
    "Angola",
    "Antigua and Barbuda",
    "Argentina",
    "Armenia",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Bangladesh",
    "Barbados",
    "Belarus",
    "Belgium",
    "Belize",
    "Benin",
    "Bhutan",
    "Bolivia",
    "Bosnia and Herzegovina",
    "Botswana",
    "Brazil",
    "Brunei",
    "Bulgaria",
    "Burkina Faso",
    "Burundi",
    "Cabo Verde",
    "Cambodia",
    "Cameroon",
    "Canada",
    "Central African Republic",
    "Chad",
    "Chile",
    "China",
    "Colombia",
    "Comoros",
    "Congo (Congo-Brazzaville)",
    "Costa Rica",
    "Croatia",
    "Cuba",
    "Cyprus",
    "Czechia (Czech Republic)",
    "Democratic Republic of the Congo",
    "Denmark",
    "Djibouti",
    "Dominica",
    "Dominican Republic",
    "Ecuador",
    "Egypt",
    "El Salvador",
    "Equatorial Guinea",
    "Eritrea",
    "Estonia",
    "Eswatini (Swaziland)",
    "Ethiopia",
    "Fiji",
    "Finland",
    "France",
    "Gabon",
    "Gambia",
    "Georgia",
    "Germany",
    "Ghana",
    "Greece",
    "Grenada",
    "Guatemala",
    "Guinea",
    "Guinea-Bissau",
    "Guyana",
    "Haiti",
    "Honduras",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Israel",
    "Italy",
    "Jamaica",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kenya",
    "Kiribati",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Latvia",
    "Lebanon",
    "Lesotho",
    "Liberia",
    "Libya",
    "Liechtenstein",
    "Lithuania",
    "Luxembourg",
    "Madagascar",
    "Malawi",
    "Malaysia",
    "Maldives",
    "Mali",
    "Malta",
    "Marshall Islands",
    "Mauritania",
    "Mauritius",
    "Mexico",
    "Micronesia",
    "Moldova",
    "Monaco",
    "Mongolia",
    "Montenegro",
    "Morocco",
    "Mozambique",
    "Myanmar (Burma)",
    "Namibia",
    "Nauru",
    "Nepal",
    "Netherlands",
    "New Zealand",
    "Nicaragua",
    "Niger",
    "Nigeria",
    "North Korea",
    "North Macedonia",
    "Norway",
    "Oman",
    "Pakistan",
    "Palau",
    "Panama",
    "Papua New Guinea",
    "Paraguay",
    "Peru",
    "Philippines",
    "Poland",
    "Portugal",
    "Qatar",
    "Romania",
    "Russia",
    "Rwanda",
    "Saint Kitts and Nevis",
    "Saint Lucia",
    "Saint Vincent and the Grenadines",
    "Samoa",
    "San Marino",
    "Sao Tome and Principe",
    "Saudi Arabia",
    "Senegal",
    "Serbia",
    "Seychelles",
    "Sierra Leone",
    "Singapore",
    "Slovakia",
    "Slovenia",
    "Solomon Islands",
    "Somalia",
    "South Africa",
    "South Korea",
    "South Sudan",
    "Spain",
    "Sri Lanka",
    "Sudan",
    "Suriname",
    "Sweden",
    "Switzerland",
    "Syria",
    "Tajikistan",
    "Tanzania",
    "Thailand",
    "Timor-Leste",
    "Togo",
    "Tonga",
    "Trinidad and Tobago",
    "Tunisia",
    "Turkey",
    "Turkmenistan",
    "Tuvalu",
    "Uganda",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "United States",
    "Uruguay",
    "Uzbekistan",
    "Vanuatu",
    "Vatican City",
    "Venezuela",
    "Vietnam",
    "Yemen",
    "Zambia",
    "Zimbabwe",
  ].sort();

  // Validation rules
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const today = new Date().toISOString().split("T")[0];

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!emailRegex.test(formData.email))
      newErrors.email = "Invalid email address";
    if (formData.guests < 1 || formData.guests > 800)
      newErrors.guests = "Number of guests must be between 1-10";
    if (!formData.arrivalDate)
      newErrors.arrivalDate = "Arrival date is required";
    if (formData.arrivalDate < today)
      newErrors.arrivalDate = "Date cannot be in the past";
    if (!formData.country) newErrors.country = "Country selection is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateSignature = (
    total_amount,
    transaction_uuid,
    product_code,
    secret
  ) => {
    const hashString = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
    const hash = CryptoJS.HmacSHA256(hashString, secret);
    return CryptoJS.enc.Base64.stringify(hash);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const totalPrice = price * formData.guests;
      const transaction_uuid = uuidv4();
      const product_code = "EPAYTEST";
      const secret = "8gBm/:&EnhH.1/q"; // Note: In production, handle this securely on backend

      const signature = generateSignature(
        totalPrice,
        transaction_uuid,
        product_code,
        secret
      );

      const esewaData = {
        amount: totalPrice.toString(),
        tax_amount: "0",
        total_amount: totalPrice.toString(),
        transaction_uuid,
        product_service_charge: "0",
        product_delivery_charge: "0",
        product_code,
        success_url: "http://localhost:5173/paymentsuccess",
        failure_url: "http://localhost:5173/paymentfailure",
        signed_field_names: "total_amount,transaction_uuid,product_code",
        signature,
      };

      setEsewaFormData(esewaData);
      setProceedToPayment(true);
    } catch (error) {
      console.error("Error preparing payment:", error);
      alert("Payment preparation failed. Please try again.");
      setIsSubmitting(false);
    }
    const newFormData = {
      ...formData,
      packageName: title,
      packageId: id,
      programRemarks: "Need to be  done",
    };
    console.log(newFormData);
    localStorage.setItem("formData", JSON.stringify(newFormData));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  useEffect(() => {
    if (proceedToPayment && esewaFormData) {
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";

      Object.entries(esewaFormData).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    }
  }, [proceedToPayment, esewaFormData]);

  useEffect(() => {
    if (showBookingForm) {
      document.body.style.overflow = "hidden";
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        guests: 1,
        arrivalDate: "",
        country: "",
        pickup: "yes",
        specialRequests: "",
      });
      setErrors({});
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showBookingForm]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        showBookingForm ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      onClick={(e) => e.target === e.currentTarget && onclose()}
      style={{
        backdropFilter: showBookingForm ? "blur(5px)" : "blur(0px)",
        WebkitBackdropFilter: showBookingForm ? "blur(5px)" : "blur(0px)",
        backgroundColor: showBookingForm ? "rgba(0, 0, 0, 0.2)" : "transparent",
        pointerEvents: showBookingForm ? "auto" : "none",
      }}
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={formVariants}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="p-8">
          {/* Header Section */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Confirm Your Booking
            </h2>
            <button
              onClick={() => setShowBookingForm(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <MdClose className="text-2xl text-gray-600" />
            </button>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Booking Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <motion.div
                  variants={itemVariants}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <div className="space-y-1">
                    <label className="text-gray-700">First Name</label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                          errors.firstName
                            ? "border-red-500"
                            : "border-gray-200"
                        }`}
                      />
                      {errors.firstName && (
                        <p className="text-red-500 text-sm">
                          {errors.firstName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-700">Last Name</label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                          errors.lastName ? "border-red-500" : "border-gray-200"
                        }`}
                      />
                      {errors.lastName && (
                        <p className="text-red-500 text-sm">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Email Field */}
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700">Email</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                        errors.email ? "border-red-500" : "border-gray-200"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">{errors.email}</p>
                    )}
                  </div>
                </motion.div>

                {/* Date and Guests */}
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700">Guest</label>
                  <div className="relative">
                    <FaUsers className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="number"
                      name="guests"
                      min="1"
                      max="50"
                      placeholder="Number of Guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-3 py-3 border ${
                        errors.guests ? "border-red-500" : "border-gray-200"
                      } `}
                    />
                    {errors.guests && (
                      <p className="text-red-500 text-sm">{errors.guests}</p>
                    )}
                  </div>

                  <label className="text-gray-700">Arrival Date</label>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="date"
                      name="arrivalDate"
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.arrivalDate}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-3 py-2 bg-white border ${
                        errors.arrivalDate
                          ? "border-red-500"
                          : "border-gray-200"
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                    />
                    {errors.arrivalDate && (
                      <p className="text-red-500 text-sm">
                        {errors.arrivalDate}
                      </p>
                    )}
                  </div>
                </motion.div>

                {/* Country Selector */}
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700">Country</label>
                  <div className="relative">
                    <FaGlobe className="absolute left-3 top-3 text-gray-400" />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                        errors.country ? "border-red-500" : "border-gray-200"
                      }`}
                    >
                      <option value="">Select Country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    {errors.country && (
                      <p className="text-red-500 text-sm">{errors.country}</p>
                    )}
                  </div>
                </motion.div>

                {/* Pickup Options */}
                <motion.div variants={itemVariants} className="space-y-4">
                  <label className="flex  items-center text-gray-700 gap-2">
                    {" "}
                    <FaCar className="left-3 top-3 text-gray-400" />
                    Pickup Service
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="pickup"
                        value="yes"
                        checked={formData.pickup === "yes"}
                        onChange={handleChange}
                        className="radio radio-primary"
                      />
                      <span>Yes</span>
                    </label>

                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="pickup"
                        value="no"
                        checked={formData.pickup === "no"}
                        onChange={handleChange}
                        className="radio radio-primary"
                      />
                      <span>No</span>
                    </label>
                  </div>
                  <span className="text-red-500">
                    Note: Only one service is free. If you choose pick-up, there
                    will be no drop-off.
                  </span>
                </motion.div>

                {/* Special Requests */}
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700 flex items-center gap-2">
                    {" "}
                    <FaCommentAlt className="left-3 top-3 text-gray-400" />{" "}
                    Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="w-full p-4 rounded-lg border border-gray-200"
                    rows="4"
                  />
                </motion.div>

                {/* Submit Buttons */}
                <motion.div
                  variants={itemVariants}
                  className="grid md:grid-cols-2 gap-4 mt-8"
                >
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="py-3 px-6 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? "Processing..." : "Confirm Booking"}
                  </button>
                </motion.div>
              </form>
            </div>

            {/* Right Column - Summary */}
            <div className="lg:col-span-1 lg:sticky lg:top-8 lg:h-fit">
              <motion.div
                variants={itemVariants}
                className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-6"
              >
                {/* Package Details */}
                <div className="pb-4 border-b border-gray-200">
                  <h3 className="text-xl font-bold mb-3 flex items-center">
                    <FaTicketAlt className="text-blue-600 mr-2" />
                    Package Details
                  </h3>
                  <div className="space-y-2">
                    <p className=" text-blue-500 font-bold">{title}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Price per person:</span>
                      <span className="font-semibold">Rs. {price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold">{duration} Day </span>
                    </div>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="pb-4 border-b border-gray-200">
                  <h3 className="text-xl font-bold mb-4">Price Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Guests:</span>
                      <span>{formData.guests}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total Price:</span>
                      <span className="text-blue-600">
                        Rs. {(price * formData.guests).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Important Notes with Cancellation Policy */}
                <div className="space-y-4 bg-gradient-to-br from-red-50 to-white p-5 rounded-lg border-l-4 border-red-500 shadow-md mt-6 mb-6">
                  <h4 className="text-lg font-bold flex items-center ">
                    <FaExclamationTriangle className="text-yellow-600 mr-2" />
                    Important Notes
                  </h4>
                  <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600">
                    <li>
                      <span className="font-semibold">
                        Cancellation Policy:
                      </span>
                      <ul className="list-[circle] pl-4 mt-1 space-y-2">
                        <li className="flex items-center gap-2">
                          <FaArrowRight />
                          Full refund if canceled 5+ days before arrival
                        </li>
                        <li className="flex items-center gap-2">
                          <FaArrowRight />
                          50% charge for 3-4 days notice
                        </li>
                        <li className="flex items-center gap-2">
                          <FaArrowRight />
                          No refund within 48 hours
                        </li>
                      </ul>
                    </li>
                    <li className="flex items-center gap-2">
                      <FaArrowRight />
                      Valid ID required at check-in
                    </li>
                    <li className="flex items-center gap-2">
                      <FaArrowRight />
                      24/7 customer support
                    </li>
                  </ul>
                </div>

                {/* Contact Information */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    📩 Need help or Send cancellation requests? Contact us at
                    <br />
                    <a
                      href="mailto:support@adventure.com"
                      className="text-blue-600 hover:underline"
                    >
                      support@adventure.com
                    </a>{" "}
                    or call
                    <a
                      href="tel:+977980710000"
                      className="text-blue-600 hover:underline"
                    >
                      {" "}
                      +977980710000
                    </a>
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BookingForm;
