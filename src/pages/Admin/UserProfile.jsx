import React from "react";
import { motion } from "framer-motion";
import {
  MdEmail,
  MdPerson,
  MdSecurity,
  MdCheckCircle,
  MdCancel,
  MdEdit,
} from "react-icons/md";

import { useNavigate } from "react-router-dom";
import Profile from "/images/Admin/profile.png";
import { Header } from "../../components/Admin";

const UserProfilePage = () => {
  const userDetails = JSON.parse(localStorage.getItem("user"));
  
  return (
    <motion.div
      className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg h-[550px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="lg:pt-2 pt-20">
        <Header category="Profile" title="User Details" />
      </div>

      <div className="flex flex-col md:flex-row gap-8 mt-6">
        {/* Left Column - Profile Picture */}
        <div className="w-full md:w-1/3 flex flex-col items-center p-6 bg-gray-50 rounded-xl">
          <div className="relative mb-4">
            <img
              className="rounded-full h-40 w-40 object-cover border-4 border-white shadow-lg"
              src={Profile}
              alt="Profile"
            />
            <div className="absolute bottom-2 right-2 bg-white p-1 rounded-full">
              {userDetails.active ? (
                <MdCheckCircle className="text-green-500 text-2xl" />
              ) : (
                <MdCancel className="text-red-500 text-2xl" />
              )}
            </div>
          </div>

          <h2 className="text-xl font-bold text-center">
            {userDetails.vendorName}
          </h2>
          <p className="text-gray-500 text-center capitalize">
            {userDetails.role.replace("-", " ")}
          </p>

          <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            <MdEdit />
            Update Profile
          </button>
        </div>

        {/* Right Column - User Details */}
        <div className="w-full md:w-2/3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information Card */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <MdPerson className="text-blue-500" />
                Personal Information
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Vendor ID</p>
                  <p className="font-medium">{userDetails.vendorId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium">{userDetails.vendorName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium flex items-center gap-1">
                    <MdEmail className="text-blue-500" />
                    {userDetails.vendorEmail}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Information Card */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <MdSecurity className="text-purple-500" />
                Account Information
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Vendor Type</p>
                  <p className="font-medium capitalize">
                    {userDetails.vendorType.replace("_", " ")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <p className="font-medium capitalize">
                    {userDetails.role.replace("-", " ")}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <div className="flex items-center gap-1">
                    {userDetails.active ? (
                      <MdCheckCircle className="text-green-500" />
                    ) : (
                      <MdCancel className="text-red-500" />
                    )}
                    <p className="font-medium">
                      {userDetails.active ? "Active" : "Inactive"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UserProfilePage;
