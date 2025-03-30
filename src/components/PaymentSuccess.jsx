import React, { useEffect, useState, useContext } from "react";
import { useSearchParams } from "react-router";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaEnvelope,
  FaUsers,
  FaTicketAlt,
  FaArrowLeft,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import e from "/images/eLogo.png";
import { StateContext } from "../contexts/SuperContextProvider";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const PaymentSuccess = () => {
  const [search] = useSearchParams();
  const dataQuery = search.get("data");
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const { formData, setFormData } = useContext(StateContext);

  useEffect(() => {
    let localFormData = {};
    const storedFormData = localStorage.getItem("formData");
    // Parse storedFormData if it exists
    if (storedFormData) {
      try {
        localFormData = JSON.parse(storedFormData);
        setFormData(localFormData);
      } catch (error) {
        console.error("Error parsing stored form data:", error);
      }
    }
    const processedDataQueries = JSON.parse(
      sessionStorage.getItem("processedDataQueries") || "[]"
    );

    if (dataQuery && !processedDataQueries.includes(dataQuery)) {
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
        sessionStorage.setItem(
          "processedDataQueries",
          JSON.stringify(processedDataQueries)
        );
      } catch (error) {
        console.error("Error processing payment data:", error);
      }
    }

    setLoading(false);
  }, [dataQuery]);

  // Function to save successful booking in the database
  const saveBookingToDatabase = async (bookingData) => {
    try {
      const response = await fetch(
        "http://localhost:8086/api/public/program/booking",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
        }
      );
      console.log("Sending booking data:", bookingData);

      if (response.ok) {
        console.log("Booking saved successfully!");
      } else {
        console.error("Failed to save booking");
        console.error(error.message);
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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-lg shadow-lg w-full max-w-xl overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center">
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center flex-col"
          >
            <FaCheckCircle className="text-5xl mb-2" />
            <h2 className="text-2xl font-bold">Payment Successful</h2>
          </motion.div>
        </div>

        <div className="p-6">
          {/* Amount */}
          <motion.div
            variants={itemVariants}
            className="flex justify-between items-center mb-6 border-b border-gray-100 pb-6"
          >
            <span className="text-gray-600 font-medium">Total Amount</span>
            <span className="text-3xl font-bold text-gray-800">
              NPR {data?.total_amount?.toLocaleString() || "0.00"}
            </span>
          </motion.div>

          {/* Transaction Details - Compact Version */}
          <motion.div variants={itemVariants} className="mb-6">
            <h3 className="text-md font-bold mb-3 flex items-center text-gray-700">
              <FaTicketAlt className="text-blue-600 mr-2" />
              Transaction Details
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex flex-col">
                <span className="text-gray-500">Transaction Code</span>
                <span className="font-medium">
                  {data?.transaction_code || "N/A"}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500">Product Code</span>
                <span className="font-medium">
                  {data?.product_code || "N/A"}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500">Payment Method</span>
                <img
                  src={e}
                  alt="Card type"
                  className="max-w-[50%] object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-gray-500">Date & Time</span>
                <span className="font-medium">
                  {new Date().toLocaleString()}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Next Steps - More Compact */}
          <motion.div
            variants={itemVariants}
            className="bg-green-50 p-4 rounded-md border-l-3 border-green-500 flex mb-6"
          >
            <FaEnvelope className="text-green-600 mt-1 mr-3 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-green-800">
                Confirmation Email Sent
              </h4>
              <p className="text-sm text-gray-600">
                Check your inbox for booking details and itinerary.
              </p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex space-x-3">
            <Link
              to="/"
              className="py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md transition-colors text-white text-center flex-1 flex items-center justify-center"
            >
              <FaArrowLeft className="mr-2" />
              Return to Home
            </Link>
          </motion.div>

          {/* Footer - Simplified */}
          <motion.div
            variants={itemVariants}
            className="p-6 bg-gray-50 border-t border-gray-200 text-center text-sm text-gray-600"
          >
            <p>
              Need help? Contact us at{" "}
              <a
                href="mailto:support@adventure.com"
                className="text-blue-600 hover:underline"
              >
                support@adventure.com
              </a>{" "}
              or call{" "}
              <a
                href="tel:+977980710000"
                className="text-blue-600 hover:underline"
              >
                +977980710000
              </a>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentSuccess;
