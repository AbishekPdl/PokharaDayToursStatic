import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaUsers, FaCalendarAlt, FaClock, FaGlobe, FaCar, FaCommentAlt } from 'react-icons/fa';
import { fadeIn, itemVariants, formVariants } from '../varient';
import { MdClose } from 'react-icons/md';

const BookingForm = ({showBookingForm, setShowBookingForm}) => {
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
  ];
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    guests: '',
    arrivalDate: '',
    arrivalTime: '',
    country: '',
    pickup: '',
    specialRequests: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);
    ""
  };

  useEffect(() => {
    if (showBookingForm) {
      document.body.style.overflow = 'hidden'; 
    } else {
      document.body.style.overflow = 'auto';
    }
  
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showBookingForm]);

  return (
    <div className={`w-full h-full fixed top-20 lg:top-0 left-0 ${showBookingForm ? 'scale-100' :'scale-0'} flex justify-center items-center transition-all duration-500 origin-top-right  z-20`}>

      <div>
         <motion.div 
      initial="hidden"
      animate="visible"
      variants={formVariants}
      className={`max-w-4xl relative mx-auto p-6 bg-gradient-to-br from-white to-blue-50 rounded-2xl mt-6 shadow-2xl border border-blue-100`}
    >
      <button onClick={()=>setShowBookingForm(false)} 
      className='absolute top-5 right-5 my-auto transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full'><MdClose/>
      </button>
      <motion.h2 
        variants={itemVariants}
        className="text-3xl font-bold text-center mb-6 text-gray-800 border-b-2 border-blue-200 pb-3"
      >
        Confirm Your Booking
      </motion.h2>
      
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
        {/* Name Fields */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <FaUser className="text-blue-500 group-hover:text-blue-600 transition-colors" />
            </div>
            <input 
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md"
            />
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <FaUser className="text-blue-500 group-hover:text-blue-600 transition-colors" />
            </div>
            <input 
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md"
            />
          </div>
        </motion.div>

        {/* Email */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <FaEnvelope className="text-blue-500 group-hover:text-blue-600 transition-colors" />
          </div>
          <input 
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md"
          />
        </motion.div>

        {/* Guests and Dates */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <FaUsers className="text-blue-500 group-hover:text-blue-600 transition-colors" />
            </div>
            <input 
              type="number"
              name="guests"
              min="1"
              placeholder="Number of Guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md"
            />
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <FaCalendarAlt className="text-blue-500 group-hover:text-blue-600 transition-colors" />
            </div>
            <input 
              type="date"
              name="arrivalDate"
              value={formData.arrivalDate}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md"
            />
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <FaClock className="text-blue-500 group-hover:text-blue-600 transition-colors" />
            </div>
            <input 
              type="time"
              name="arrivalTime"
              value={formData.arrivalTime}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md"
            />
          </div>
        </motion.div>

        {/* Country Selection */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <FaGlobe className="text-blue-500 group-hover:text-blue-600 transition-colors" />
          </div>
          <select 
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md appearance-none"
          >
            <option value="">Select your country</option>
            {countries.map((country) => (
              <option key={country} value={country.toLowerCase()}>{country}</option>
            ))}
          </select>
        </motion.div>

        {/* Pickup Option */}
        <motion.div 
          variants={itemVariants} 
          className="bg-white p-3 rounded-lg border border-gray-200 hover:shadow-md transition-all"
        >
          <div className="flex items-center mb-2">
            <FaCar className="text-blue-500 mr-2" />
            <span className="font-semibold text-gray-700">Free Pickup Service</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <label className="flex items-center justify-between p-2 border rounded-lg cursor-pointer hover:bg-blue-50 transition-colors">
              <input 
                type="radio" 
                name="pickup" 
                value="yes" 
                checked={formData.pickup === 'yes'}
                onChange={handleChange}
                className="mr-2" 
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center p-2 border rounded-lg cursor-pointer hover:bg-blue-50 transition-colors">
              <input 
                type="radio" 
                name="pickup" 
                value="no" 
                checked={formData.pickup === 'no'}
                onChange={handleChange}
                className="mr-2" 
              />
              <span>No</span>
            </label>
          </div>
          <span className="text-sm text-red-400">Note: One pickup or drop-off is free.</span>
        </motion.div>

        {/* Special Requests */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute top-3 left-3">
            <FaCommentAlt className="text-blue-500 group-hover:text-blue-600 transition-colors" />
          </div>
          <textarea 
            name="specialRequests"
            placeholder="Special Requests or Requirements..."
            value={formData.specialRequests}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all hover:shadow-md min-h-[100px]"
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-3">
          <button 
            type="button"
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors text-gray-700 font-semibold"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] font-semibold shadow-lg"
          >
            Proceed with Khalti
          </button>
        </motion.div>
      </form>
      </motion.div>
      </div>
   
    </div>

  );
};

export default BookingForm;