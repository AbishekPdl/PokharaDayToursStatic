import React from "react";
import { motion } from "framer-motion";
import { FaTimesCircle, FaHome } from "react-icons/fa";
import e from "/images/eLogo.png";
import { Link } from "react-router-dom";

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

const PaymentFailure = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div
        className="bg-white rounded-lg shadow-lg w-full max-w-md overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          className="p-5 bg-gradient-to-r from-red-600 to-red-700 text-white text-center"
          variants={itemVariants}
        >
          <FaTimesCircle className="text-4xl mb-2 mx-auto" />
          <h2 className="text-xl font-bold">Payment Failed</h2>
          <p className="text-sm mt-1 opacity-90">
            Transaction could not be completed
          </p>
        </motion.div>

        <div className="p-5">
          {/* Error Message with more detail */}
          <motion.div
            className="bg-red-50 p-4 rounded-md border-l-4 border-red-500 mb-6"
            variants={itemVariants}
          >
            <h4 className="text-sm font-bold text-red-800 mb-1">
              Payment Processing Error
            </h4>
            <p className="text-sm text-gray-700">
              We were unable to process your payment. This could be due to
              insufficient funds, network issues, or card restrictions.
            </p>
          </motion.div>

          {/* Simple transaction info */}
          <motion.div
            className="mb-5 border-b border-gray-200 pb-4"
            variants={itemVariants}
          >
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Transaction Information
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex flex-col">
                <span className="text-gray-500">Date & Time</span>
                <span className="font-medium">
                  {new Date().toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-center flex-col">
                <span className="text-gray-500">Payment Method</span>
                <div className="w-full  rounded flex items-center justify-center">
                  <img
                    src={e}
                    alt="Card type"
                    className="max-w-[50%] object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* What to do next */}
          <motion.div
            className="bg-blue-50 p-3 rounded-md mb-5 text-sm border-l-4 border-blue-400"
            variants={itemVariants}
          >
            <p className="text-blue-800 font-medium mb-1">What to do next:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1 pl-1">
              <li>Check your card details</li>
              <li>Ensure you have sufficient funds</li>
              <li>Try a different payment method</li>
            </ul>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex flex-col space-y-3 mt-6"
            variants={itemVariants}
          >
            <Link
              to="/"
              className="py-3 px-4 bg-gray-600 hover:bg-gray-700 rounded-md transition-colors text-white text-center font-medium"
            >
              <div className="flex items-center justify-center">
                <FaHome className="mr-2" />
                Return to Home
              </div>
            </Link>
          </motion.div>

          {/* Minimal support info */}
          <motion.div
            className="mt-6 text-center text-xs text-gray-500"
            variants={itemVariants}
          >
            <p>
              Need help?{" "}
              <a href="#" className="text-red-600 hover:underline">
                Contact support
              </a>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentFailure;
