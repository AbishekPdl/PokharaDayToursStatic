import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MdEmail,
  MdPerson,
  MdSecurity,
  MdCheckCircle,
  MdCancel,
  MdSave,
} from "react-icons/md";

import { Header } from "../../components/Admin";
import Profile from "/images/Admin/profile.png";
import api from "../../api/api";
import { toast } from "react-toastify";

const UserProfilePage = () => {
  const initialUserDetails = JSON.parse(localStorage.getItem("user"));
  const [userDetails, setUserDetails] = useState(initialUserDetails);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      const vendorDTO = {
        vendorName: userDetails.vendorName,
        vendorEmail: userDetails.vendorEmail,
        address: userDetails.address,
        contact: userDetails.contact,
        vendorType: userDetails.vendorType,
        active: userDetails.active
      };

      // console.log(vendorDTO);
      const response = await api.put(
        `/api/super/admin/my-vendor-update/${userDetails.vendorId}`,
        vendorDTO
      );

      // Update local storage with new data
      localStorage.setItem("user", JSON.stringify({
        ...userDetails,
        ...vendorDTO
      }));

      toast.success( "Profile updated successfully!");
    } catch (err) {
      setError( "Failed to update profile. Please try again.");
      toast.error( error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <motion.div
      className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg h-[550px] "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="lg:pt-2 pt-20">
        <Header category="Profile" title="User Details" />
      </div>

      <form onSubmit={handleSubmit}>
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

            <button 
              type="submit"
              disabled={isSubmitting}
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition disabled:bg-blue-300"
            >
              <MdSave />
              {isSubmitting ? "Updating..." : "Update Profile"}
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
                    <label className="text-sm text-gray-500" htmlFor="vendorName">Full Name</label>
                    <input
                      type="text"
                      id="vendorName"
                      name="vendorName"
                      value={userDetails.vendorName}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-500" htmlFor="vendorEmail">Email</label>
                    <div className="relative">
                      <input
                        type="email"
                        id="vendorEmail"
                        name="vendorEmail"
                        value={userDetails.vendorEmail}
                        onChange={handleChange}
                        className="w-full p-2 pl-8 border rounded-md bg-white"
                      />
                      <MdEmail className="text-blue-500 absolute left-2 top-1/2 transform -translate-y-1/2" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500" htmlFor="contact">Contact</label>
                    <input
                      type="text"
                      id="contact"
                      name="contact"
                      value={userDetails.contact}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-500" htmlFor="address">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={userDetails.address}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-md bg-white"
                    />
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
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="p-2 bg-gray-100 rounded-md ">
                      {userDetails.vendorEmail}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Vendor Type</p>
                    <p className="p-2 bg-gray-100 rounded-md capitalize">
                      {userDetails.vendorType.replace("_", " ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Role</p>
                    <p className="p-2 bg-gray-100 rounded-md capitalize">
                      {userDetails.role.replace("-", " ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <div className="flex items-center gap-2 p-2 bg-gray-100 rounded-md">
                      {userDetails.active ? (
                        <MdCheckCircle className="text-green-500" />
                      ) : (
                        <MdCancel className="text-red-500" />
                      )}
                      <span className="font-medium">
                        {userDetails.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default UserProfilePage;