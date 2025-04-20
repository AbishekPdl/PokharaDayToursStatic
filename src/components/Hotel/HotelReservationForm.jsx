import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaHotel, FaBed, FaUsers, FaCalendarAlt, FaGlobe, FaCar, FaCommentAlt, FaUserFriends,FaMoneyBillAlt, FaArrowRight, FaExclamationTriangle, FaCalendarDay, FaReceipt, FaClock, FaMoon,FaWallet, FaTimesCircle  } from 'react-icons/fa';
import { MdClose } from 'react-icons/md';
import { itemVariants, formVariants } from '../../varient';
import axios from 'axios';
import { toast } from 'react-toastify';

const HotelReservationForm = ({ showReservationForm, setShowReservationForm, formData, setFormData, roomCapacity}) => {
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [stayDuration, setStayDuration] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  console.log(formData);
    
  const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", 
    "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", 
    "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", 
    "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", 
    "Comoros", "Congo (Congo-Brazzaville)", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia (Czech Republic)", 
    "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", 
    "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini (Swaziland)", "Ethiopia", "Fiji", "Finland", 
    "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", 
    "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", 
    "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", 
    "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", 
    "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", 
    "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar (Burma)", "Namibia", "Nauru", "Nepal", 
    "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", 
    "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", 
    "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", 
    "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", 
    "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", 
    "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", 
    "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", 
    "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", 
    "Zambia", "Zimbabwe"
  ].sort();

  useEffect(() => {
    if (formData.arrivalDate && formData.departureDate) {
      const arrival = new Date(formData.arrivalDate);
      const departure = new Date(formData.departureDate);
  
      // Calculate the difference in days
      const diffTime = Math.abs(departure - arrival);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
      setStayDuration(diffDays);
  
      // Parse the price per night (remove non-numeric characters and convert to number)
      const pricePerNight = parseFloat(formData.amount);
  
      // Calculate total amount based on price per night and duration
      if (diffDays > 0 && !isNaN(pricePerNight)) {
        const total = pricePerNight * diffDays;
        setTotalAmount(total);
      } else {
        setTotalAmount(0); 
      }
    }
  }, [formData.arrivalDate, formData.departureDate, formData.amount]);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const today = new Date().toISOString().split('T')[0];

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email address';
    if (formData.guest < 1 || formData.guest > 10) newErrors.guest = 'Number of guests must be between 1-10';
    if (!formData.arrivalDate) newErrors.arrivalDate = 'Arrival date is required';
    if (formData.arrivalDate < today) newErrors.arrivalDate = 'Date cannot be in the past';
    if (!formData.departureDate) newErrors.departureDate = 'Departure date is required';
    if (formData.departureDate <= formData.arrivalDate) newErrors.departureDate = 'Departure date must be after arrival date';
    if (!formData.country) newErrors.country = 'Country selection is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const arrivalDate =new Date(formData.arrivalDate).toISOString().split('T')[0];
  const departureDate = new Date(formData.departureDate).toISOString().split('T')[0];

  console.log(arrivalDate, departureDate);
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!validateForm()) {
      // Scroll to first error
      const firstError = document.querySelector('.border-red-500');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
  
    setIsSubmitting(true);
    setLoading(true);
    setError(null);
    try {

      // Prepare the payload in the correct JSON format
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        hotelId: formData.hotels , 
        roomTypeId: formData.roomType ,
        amount: totalAmount,
        arrivalDate: arrivalDate,
        departureDate: departureDate,
        guest: parseInt(formData.guest),
        reservationStatus: formData.reservationStatus,
        pickup: formData.pickup,
        specialRequests: formData.specialRequests,
        country: formData.country,
        hotelName: formData.hotelName,
        roomTypeName: formData.roomTypeName
      };
  
      // Make API call to book the hotel
      const response = await axios.post(
        'http://localhost:8086/api/public/create-booking',
        payload,
        {
          headers: {
            'Content-Type': 'application/json', 
          },
        }
      );
  
      console.log("Booking response:", response.data);
      setSuccess(true);
      toast.success("Booking successful! Your reservation has been confirmed.")
      setShowReservationForm(false);
    } catch (err) {
      console.error("Error booking hotel:", err);
      setError("Failed to complete booking. Please try again.");
      toast.error("Failed to complete booking. Please try again");
    } finally {
      setLoading(false);
      setIsSubmitting(false);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Format a number as currency
  const formatCurrency = (amount) => {
    return '$' + parseFloat(amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
  };

  return (
    <div 
    className={`fixed top-0 left-0 w-full h-full ${showReservationForm ? 'scale-100' : 'scale-0'} flex items-center justify-center transition-all duration-300 z-50 bg-black bg-opacity-50`}
    onClick={(e)=>{e.target ===e.currentTarget && setShowReservationForm(false)}}
    >
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={formVariants}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Confirm Your Reservation</h2>
            <button 
              onClick={() => setShowReservationForm(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <MdClose className="text-2xl text-gray-600" />
            </button>
          </div>
  
          {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded" role="alert">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
  
          {success && (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded" role="alert">
              <p className="font-bold">Success!</p>
              <p>Your booking has been confirmed. Please check your email for details.</p>
            </div>
          )}
  
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-gray-700 font-medium">First Name*</label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.firstName ? 'border-red-500' : 'border-gray-200'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors`}
                        placeholder="Enter your first name"
                      />
                      {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                    </div>
                  </div>
  
                  <div className="space-y-1">
                    <label className="text-gray-700 font-medium">Last Name*</label>
                    <div className="relative">
                      <FaUser className="absolute left-3 top-3 text-gray-400" />
                      <input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.lastName ? 'border-red-500' : 'border-gray-200'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors`}
                        placeholder="Enter your last name"
                      />
                      {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                    </div>
                  </div>
                </motion.div>
  
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700 font-medium">Email*</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </motion.div>
  
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700 font-medium">Number of Guests*</label>
                  <div className="relative">
                    <FaUsers className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="number"
                      name="guest"
                      value={formData.guest}
                      onChange={handleChange}
                      min="1"
                      max={roomCapacity}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.guest ? 'border-red-500' : 'border-gray-200'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors`}
                    />
                    {errors.guest && <p className="text-red-500 text-sm mt-1">{errors.guest}</p>}
                  </div>
                </motion.div>
  
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700 font-medium">Country*</label>
                  <div className="relative">
                    <FaGlobe className="absolute left-3 top-3 text-gray-400" />
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.country ? 'border-red-500' : 'border-gray-200'} focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors`}
                    >
                      <option value="">Select Country</option>
                      {countries.map(country => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                    {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                  </div>
                </motion.div>
  
                <motion.div variants={itemVariants} className="space-y-4">
                  <label className="flex items-center text-gray-700 font-medium gap-2"> 
                    <FaCar className="text-gray-400" />Pickup Service
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center space-x-2 bg-gray-50 p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                      <input 
                        type="radio" 
                        name="pickup"  
                        value="yes" 
                        checked={formData.pickup === 'yes'}
                        onChange={handleChange}
                        className="radio radio-primary" 
                      />
                      <span>Yes</span>
                    </label>
                    <label className="flex items-center space-x-2 bg-gray-50 p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                      <input 
                        type="radio" 
                        name="pickup"  
                        value="no" 
                        checked={formData.pickup === 'no'}
                        onChange={handleChange}
                        className="radio radio-primary" 
                      />                    
                      <span>No</span>
                    </label>
                  </div>
                  <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">
                    Note: Only one service is free. If you choose pick-up, there will be no drop-off.
                  </div>
                </motion.div>
  
                <motion.div variants={itemVariants} className="space-y-1">
                  <label className="text-gray-700 font-medium flex items-center gap-2"> 
                    <FaCommentAlt className="text-gray-400"/> Special Requests
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="w-full p-4 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                    placeholder="Any special requirements? (e.g., early check-in, dietary needs, accessibility requirements)"
                    rows="4"
                  />
                </motion.div>
  
                <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setShowReservationForm(false)}
                    className="py-3 px-6 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex justify-center items-center gap-2"
                  >
                    <MdClose /> Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>Confirm Booking</>
                    )}
                  </button>
                </motion.div>
              </form>
            </div>
  
            <div className="lg:col-span-1 lg:sticky lg:top-8 lg:h-fit">
              <motion.div variants={itemVariants} className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-6 shadow-md">
                {/* Hotel and Room Details */}
                <div className="pb-4 border-b border-gray-200">
                  <h3 className="text-xl font-bold mb-3 flex items-center">
                    <FaHotel className="text-blue-600 mr-2" />
                    {formData.hotelName}
                  </h3>
                  <div className="flex items-center text-lg font-semibold mb-4">
                    <FaBed className="text-blue-600 mr-2" />
                    {formData.roomTypeName}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaUserFriends className="text-gray-500" /> Room Capacity:
                      </span>
                      <span className="font-semibold">{roomCapacity}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaMoneyBillAlt className="text-gray-500" /> Price per Night:
                      </span>
                      <span className="font-semibold">{formData.amount}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaCalendarDay className="text-gray-500" /> Arrival Date:
                      </span>
                      <span className="font-semibold">{new Date(formData.arrivalDate).toISOString().split('T')[0]}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaCalendarAlt className="text-gray-500" /> Departure Date:
                      </span>
                      <span className="font-semibold">{new Date(formData.departureDate).toISOString().split('T')[0]}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaClock className="text-gray-500" /> Duration:
                      </span>
                      <span className="font-semibold">{stayDuration > 0 ? `${stayDuration} night${stayDuration > 1 ? 's' : ''}` : ''}</span>
                    </div>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="pb-4 border-b border-gray-200">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FaReceipt className="text-blue-600" /> Price Summary
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaUserFriends className="text-gray-500" /> Guests:
                      </span>
                      <span>{formData.guest}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaMoneyBillAlt className="text-gray-500" /> Price per Night:
                      </span>
                      <span className="font-semibold">{formData.amount}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-600 flex items-center gap-2">
                        <FaMoon className="text-gray-500" /> Number of Nights:
                      </span>
                      <span>{stayDuration}</span>
                    </div>

                    <div className="h-px bg-gray-200 my-2"></div>

                    <div className="flex justify-between font-bold text-lg">
                      <span className="flex items-center gap-2">
                        <FaWallet className="text-blue-600" /> Total Price:
                      </span>
                      <span className="text-blue-600">
                        {totalAmount > 0 ? formatCurrency(totalAmount) : 'Select dates'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Important Notes */}
                <div className="space-y-4 bg-gradient-to-br from-red-50 to-white p-5 rounded-lg border-l-4 border-red-500 shadow-sm mt-6 mb-6">
                  <h4 className="text-lg font-bold flex items-center gap-2">
                    <FaExclamationTriangle className="text-yellow-600" /> Important Notes
                  </h4>
                  <ul className="list-disc pl-5 space-y-3 text-sm text-gray-600">
                    <li>
                      <span className="font-semibold flex items-center gap-2">
                        <FaTimesCircle className="text-red-500" /> Cancellation Policy:
                      </span>
                      <ul className="list-[circle] pl-4 mt-1 space-y-2">
                        <li className="flex items-start gap-2">
                          <FaArrowRight className="mt-1 flex-shrink-0" /> Full refund if canceled 5+ days before arrival
                        </li>
                        <li className="flex items-start gap-2">
                          <FaArrowRight className="mt-1 flex-shrink-0" /> 50% charge for 3-4 days notice
                        </li>
                        <li className="flex items-start gap-2">
                          <FaArrowRight className="mt-1 flex-shrink-0" /> No refund within 48 hours
                        </li>
                      </ul>
                    </li>
                    <li className="flex items-start gap-2">
                      <FaArrowRight className="mt-1 flex-shrink-0" /> Valid ID required at check-in
                    </li>
                    <li className="flex items-start gap-2">
                      <FaArrowRight className="mt-1 flex-shrink-0" /> 24/7 customer support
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
                    </a>
                    or call
                    <a
                      href="tel:+977980710000"
                      className="text-blue-600 hover:underline"
                    >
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

export default HotelReservationForm;