import React, { useState } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {toast} from "react-toastify"
const AddPackage = () => {
  const [formData, setFormData] = useState({
    package_title: '',
    package_description: '',
    package_price: '',
    package_duration: '',
    start_date: '',
    end_date: '',
    destination: '',
    tour_image_url: '',
    package_itinerary: '',
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
  
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "file" ? files[0] : value,
    }));
  };


  const handleQuilChange = (value, name) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();


    const formDataToSend = new FormData();
    const packageData = {
      packageTitle: formData.package_title,
      packageDescription: formData.package_description,
      packagePrice: formData.package_price,
      packageDuration: formData.package_duration,
      startDate: formData.start_date,
      endDate: formData.end_date,
      destination: formData.destination,
      itinerary: formData.package_itinerary,
    };
    
    // Convert object to JSON string
    formDataToSend.append("packageData", JSON.stringify(packageData)); 
    
    // Append the image file (Ensure formData.tour_image_url is a File object)
    if (formData.tour_image_url instanceof File) {
      formDataToSend.append("file", formData.tour_image_url);
    } else {
      console.error("No valid file selected");
      return;
    }

    try{

      const response = await axios.post("http://localhost:8086/api/v1/add-package/create", formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data', 
        },
      });
console.log(response);
toast.success("Package added successfully");
setFormData({    package_title: '',
  package_description: '',
  package_price: '',
  package_duration: '',
  start_date: '',
  end_date: '',
  destination: '',
  tour_image_url: '',
  package_itinerary: ''})

    }catch(e){
      console.log(e);
      toast.error("Faild to add Package ")
    }
    console.log(formData);
  };


  return (
    <div className="m-4 p-6 bg-white shadow-2xl rounded-lg border border-customBlue">
      {/* TITLE - More Visible */}
      <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4 border-customCyan">
        Add New Tour Package
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Package Name */}
          <div>
            <label htmlFor="packageTitle" className="block text-lg font-semibold text-gray-800">Package Title:</label>
            <input
              type="text"
              id="packageName"
              name="package_title"
              value={formData.package_title}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-lg font-semibold text-gray-800">Description:</label>
            <textarea
              id="description"
              name="package_description"
              value={formData.package_description}
              onChange={handleChange}
              required
              rows="4"
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

        {/* Itinerary */}
          <div>
            <label htmlFor="Itinerary" className=" text-lg font-semibold text-gray-800">Itinerary:</label>
            <ReactQuill
              id="itinerary"
              name="package_itinerary"
              value={formData.package_itinerary}
              onChange={(value) => handleQuilChange(value, 'package_itinerary')}
              required
              theme="snow"
              rows="4"
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-lg font-semibold text-gray-800">Price:</label>
            <input
              type="number"
              id="price"
              name="package_price"
              value={formData.package_price}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="duration" className="block text-lg font-semibold text-gray-800">Duration (Days):</label>
            <input
              type="number"
              id="duration"
              name="package_duration"
              value={formData.package_duration}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

          {/* Start Date */}
          <div>
            <label htmlFor="startDate" className="block text-lg font-semibold text-gray-800">Start Date:</label>
            <input
              type="date"
              id="startDate"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

          {/* End Date */}
          <div>
            <label htmlFor="endDate" className="block text-lg font-semibold text-gray-800">End Date:</label>
            <input
              type="date"
              id="endDate"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

          {/* Destination */}
          <div>
            <label htmlFor="destination" className="block text-lg font-semibold text-gray-800">Destination:</label>
            <input
              type="text"
              id="destination"
              name="destination"
              value={formData.destination}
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
              name="tour_image_url"
              onChange={handleChange}
              required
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
            Add Package
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddPackage;
