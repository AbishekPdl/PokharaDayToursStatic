import React, { useState } from 'react';
import axios from 'axios';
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
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await axios.post("http://localhost:8086/api/v1/add-package/create",{
        packageTitle: formData.package_title,
        packageDescription: formData.package_description,
        packagePrice: formData.package_price,
        packageDuration: formData.package_duration,
        startDate: new Date(formData.start_date).toISOString().slice(0,10),
        endDate: new Date(formData.end_date).toISOString().slice(0,10),
        destination: formData.destination,
        packageImageUrl: formData.tour_image_url,
      });
console.log(response);
    }catch(e){
      console.log(e);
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
              type="url"
              id="imageUrl"
              name="tour_image_url"
              value={formData.tour_image_url}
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
