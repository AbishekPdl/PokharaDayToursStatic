import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toast } from "react-toastify";
import { MdClose } from 'react-icons/md';

const EditHotels = ({ showEditHotel, setShowEditHotel, hotelId, formData, setFormData, setReloadTrigger}) => {

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleQuillChange = (value, name) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value || ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    const vendorHotelsData = {
        hotelName: formData.hotel_name,
        hotelDescription: formData.hotel_description,
        hotelPrice: formData.hotel_price,
        hotelDestination: formData.hotel_destination,
        hotelContact: formData.hotel_contact,
        vendorId: formData.vendor_id,
        hotelImageUrl: formData.hotel_image_url instanceof File ? "" : formData.hotel_image_url || "",  // Ensure it's an empty string if no image is selected
    };

    formDataToSend.append("hotelsData", JSON.stringify(vendorHotelsData)); //

    if (formData.hotel_image_url && formData.hotel_image_url instanceof File) {
      formDataToSend.append("file", formData.hotel_image_url);
    }

    try {
      const response = await axios.put(`http://localhost:8086/api/admin/update-hotel/${hotelId}`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // console.log(response);
      toast.success("Hotel updated successfully!");
      setShowEditHotel(false);
      setReloadTrigger(prev=>!prev);
      

    } catch (error) {
      console.error("Failed to update hotel:", error);
      toast.error("Failed to update hotel. Try again.");
    }
  };

  return (
        <div className={`
          fixed 
          inset-0 
          z-50 
          flex 
          items-center 
          justify-center 
          bg-black/15 
          bg-opacity-50 
          transition-all 
          duration-300 
          ${showEditHotel  
            ? 'opacity-100 visible' 
            : 'opacity-0 invisible'}
        `}
        onClick={showEditHotel ? (e) => e.target === e.currentTarget && setShowEditHotel(false) : undefined}
        style={{
          backdropFilter: showEditHotel ? 'blur(5px)' : 'blur(0px)',
          pointerEvents: showEditHotel ? 'auto' : 'none',
          transition: showEditHotel ? 'all 300ms' : 'none', 
        }}
        >
    
        <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
          <button onClick={()=>setShowEditHotel(false)} 
          className='absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full'><MdClose/>
          </button>
    
          {/* TITLE - More Visible */}
          <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4  border-customCyan">
            Edit Hotel Details
          </h2>
    
          <form onSubmit={handleSubmit}>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* hotel Name */}
              <div>
                <label htmlFor="hotelTitle" className="block text-lg font-semibold text-gray-800">Hotel Name:</label>
                <input
                  type="text"
                  id="hotelName"
                  name="hotel_name"
                  value={formData.hotel_name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
    
                  {/* hotel  Description */}
              <div>
                <label htmlFor="hotelTitleDescription" className="block text-lg font-semibold text-gray-800">Hotel Desription:</label>
                <input
                  type="text"
                  id="hotelDescription"
                  name="hotel_description"
                  value={formData.hotel_description}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                />
              </div>
    
    
              {/* Description */}
              {/* <div>
                <label htmlFor="description" className="block text-lg font-semibold text-gray-800"> Detail Description:</label>
                <ReactQuill
                  id="description"
                  name="hotel_description"
                  value={formData.hotel_description ||''}
                  onChange={(value) => handleQuilChange(value, 'hotel_description')}
                  required
                  rows="4"
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                />
              </div> */}
    
              {/* Price */}
              <div>
                <label htmlFor="price" className="block text-lg font-semibold text-gray-800">Price:</label>
                <input
                  type="number"
                  id="price"
                  name="hotel_price"
                  value={formData.hotel_price}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                />
              </div>
    
              {/* Destination */}
              <div>
                <label htmlFor="hotelDestination" className="block text-lg font-semibold text-gray-800">Destination:</label>
                <input
                  type="text"
                  id="hotelDestination"
                  name="hotel_destination"
                  value={formData.hotel_destination}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                />
              </div>
    
              {/* Contact */}
              <div>
                <label htmlFor="hotelContact" className="block text-lg font-semibold text-gray-800">Contact:</label>
                <input
                  type="text"
                  id="hotelContact"
                  name="hotel_contact"
                  value={formData.hotel_contact}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                />
              </div>
    
    
              {/* Image URL */}
              <div>
                <label htmlFor="imageUrl" className="block text-lg font-semibold text-gray-800">Image URL:</label>
                <input
                  type="file"
                  id="imageUrl"
                  name="hotel_image_url"
                  onChange={handleChange}
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                />
              </div>
            </div>
    
        {/* Submit Button */}
        <div className="mt-6 text-center">
          <button
            type="submit"
            className="px-6 py-3 bg-gray-100 text-gray-500 font-semibold text-lg rounded-lg shadow-md hover:bg-customCyan focus:outline-none focus:ring-2 focus:ring-customCyan"
          >
            Update Changes
          </button>
        </div>
          </form>
        </div>
        </div>

  );
};

export default EditHotels;
