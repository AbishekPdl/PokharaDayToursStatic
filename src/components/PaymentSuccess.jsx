import React, { useEffect, useState, useContext} from "react";
import { useSearchParams } from "react-router";
import { motion } from 'framer-motion';
import { FaCheckCircle, FaCalendarAlt, FaEnvelope, FaUsers, FaTicketAlt, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { StateContext } from "../contexts/MainContextProvide";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6,
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const PaymentSuccess = () => {
  const [search] = useSearchParams();
  const dataQuery = search.get("data");
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const {formData, setFormData} = useContext(StateContext);

  useEffect(() => {
    let localFormData = {};
    const storedFormData = localStorage.getItem("formData");
    // Parse storedFormData if it exists
    if (storedFormData) {
      try {
        localFormData = JSON.parse(storedFormData);
        setFormData(localFormData);
        // console.log(localFormData); 
      } catch (error) {
        console.error("Error parsing stored form data:", error);
      }
    }
    const processedDataQueries = JSON.parse(sessionStorage.getItem('processedDataQueries') || '[]');

    if (dataQuery&& !processedDataQueries.includes(dataQuery)) {
      try {
        const resData = atob(dataQuery);
        const resObject = JSON.parse(resData);
        console.log("Payment Data:", resObject);
  
        // Merge localStorage data with payment response
        const finalData = { ...localFormData, ...resObject };
        setData(finalData); // Update any additional state if necessary
        console.log(finalData);
        // Send the merged data to the backend
        saveBookingToDatabase(finalData);

        processedDataQueries.push(dataQuery);
        sessionStorage.setItem('processedDataQueries', JSON.stringify(processedDataQueries));
        
      } catch (error) {
        console.error("Error processing payment data:", error);
      }
    }
    
    setLoading(false);
  }, [dataQuery]);
  

  // Function to save successful booking in the database
  const saveBookingToDatabase = async (bookingData) => {
    try {
      const response = await fetch("http://localhost:8086/api/v1/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
        
      });
      console.log("Sending booking data:", bookingData);


      if (response.ok) {
        console.log("Booking saved successfully!");
        
      } else {
        console.error("Failed to save booking");
      }
    } catch (error) {
      console.error("Error saving booking:", error);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="spinner-border text-blue-600" role="status">
            <span className="sr-only">Loading...</span>
          </div>
          <p className="mt-4 text-gray-600">Processing your payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden"
      >
        {/* Header Section */}
        <div className="p-8 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center">
          <motion.div variants={itemVariants}>
            <FaCheckCircle className="inline-block text-6xl mb-4" />
            <h2 className="text-3xl font-bold">Payment Successful!</h2>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="p-8">
          {/* Amount Information */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <p className="text-gray-500 mb-2">Total Amount Paid</p>
            <p className="text-4xl font-bold text-gray-800">
              NPR {data.total_amount ? parseFloat(data.total_amount).toLocaleString() : '0.00'}
            </p>
          </motion.div>

          {/* Transaction Details */}
          <motion.div variants={itemVariants} className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4 mb-8">
            <h3 className="text-xl font-bold mb-3 flex items-center">
              <FaTicketAlt className="text-blue-600 mr-2" />
              Transaction Details
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Transaction ID:</span>
                <span className="font-semibold">{data.transaction_uuid || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Product Code:</span>
                <span className="font-semibold">{data.product_code || 'N/A'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-semibold">eSewa</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Date & Time:</span>
                <span className="font-semibold">{new Date().toLocaleString()}</span>
              </div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div variants={itemVariants} className="space-y-4 bg-gradient-to-br from-green-50 to-white p-5 rounded-lg border-l-4 border-green-500 shadow-md mb-6">
            <h4 className="text-lg font-bold flex items-center">
              <FaEnvelope className="text-green-600 mr-2" />
              What's Next?
            </h4>
            <p className="text-gray-600">
              We've sent a confirmation email with all booking details to your registered email address. 
              Please check your inbox (and spam folder) for the detailed itinerary.
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4 mt-8">
            <Link to="/" className="py-3 px-6 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center flex items-center justify-center">
              <FaArrowLeft className="mr-2" />
              Return to Home
            </Link>
            <Link to="/my-bookings" className="py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-center">
              View My Bookings
            </Link>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div variants={itemVariants} className="p-6 bg-gray-50 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>
            Need help? Contact us at{" "}
            <a href="mailto:support@adventure.com" className="text-blue-600 hover:underline">
              support@adventure.com
            </a>{" "}
            or call{" "}
            <a href="tel:+977980710000" className="text-blue-600 hover:underline">
              +977980710000
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;