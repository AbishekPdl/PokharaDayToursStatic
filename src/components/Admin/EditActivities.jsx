import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { toast } from "react-toastify";
import { MdClose } from 'react-icons/md';

const EditActivities = ({ showEditActivities, setShowEditActivities, activitiesId, formData, setFormData}) => {
//   const [formData, setFormData] = useState({
//     activities_title: '',
//     activities_description: '',
//     activities_price: '',
//     activities_duration: '',
//     destination: '',
//     tour_image_url: '',
//     activities_itinerary: '',
//     activities_titleDescription: '',
//   });

//   useEffect(() => {
//     if (activitiesId) {
//       fetchactivitiesData();
//       console.log(fetchactivitiesData);
//     }
//   }, [activitiesId]);

//   const fetchactivitiesData = async () => {
//     try {
//       const response = await axios.get(`http://localhost:8086/api/v1/activitiess/${activitiesId}`);
//       const activitiesData = response.data;
//       setFormData({
//         activities_title: activitiesData.activitiesTitle || '',
//         activities_description: activitiesData.activitiesDescription || '',
//         activities_price: activitiesData.activitiesPrice || '',
//         activities_duration: activitiesData.activitiesDuration || '',
//         destination: activitiesData.destination || '',
//         activities_itinerary: activitiesData.itinerary || '',
//         activities_titleDescription: activitiesData.activitiesTitleDescription || '',
//         tour_image_url: '',
//       });
     
//     } catch (error) {
//       console.error("Failed to fetch activities data:", error);
//       toast.error("Failed to load activities details.");
//     }
//   };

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

  console.log(showEditactivities);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    const activitiesData = {
        activitiesTitle: formData.activities_title,
        activitiesDescription: formData.activities_description,
        activitiesPrice: formData.activities_price,
        activitiesDuration: formData.activities_duration,
        activitiesDestination: formData.destination,
        activitiesItinerary: formData.activities_itinerary,
        activitiesTitleDescription:formData.activities_titleDescription,
    };

    formDataToSend.append("activitiesData", JSON.stringify(activitiesData));

    if (formData.activitiess_image_url instanceof File) {
      formDataToSend.append("file", formData.activities_image_url);
    }

    try {
      await axios.put(`http://localhost:8086/api/v1/activities/update/${activitiesId}`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success("Activities updated successfully!");
      setShowEditActivities(false);
    } catch (error) {
      console.error("Failed to update activities:", error);
      toast.error("Failed to update activities. Try again.");
    }
  };

  return (
    <div className={`  w-full h-full fixed top-20 lg:top-0 left-0 ${showEditActivities ? 'scale-100' :'scale-0'} flex justify-center items-center  transition-all duration-500 origin-top-right z-10`}>

    <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
      <button onClick={()=>setShowEditActivities(false)} 

      className='absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full'><MdClose/></button>

      {/* TITLE - More Visible */}
      <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4  border-customCyan">
        Edit Your Activities
      </h2>

      <form onSubmit={handleSubmit}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left ">
          {/* activities Name */}
          <div>
            <label htmlFor="activitiesTitle" className="block  text-lg font-semibold text-gray-800">Activities Title:</label>
            <input
              type="text"
              id="activitiesName"
              name="activities_title"
              value={formData.activities_title}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

              {/* activities title Description */}
          <div>
            <label htmlFor="activitiesTitleDescription" className="block text-lg font-semibold text-gray-800">Title Description:</label>
            <input
              type="text"
              id="activitiesTitleDescription"
              name="activities_titleDescription"
              value={formData.activities_titleDescription}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>


          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-lg font-semibold text-gray-800"> Detail Description:</label>
            <ReactQuill
              id="description"
              name="activities_description"
              value={formData.activities_description ||''}
              onChange={(value) => handleQuillChange(value, 'activities_description')}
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
              name="activities_itinerary"
              value={formData.activities_itinerary || ''}
              onChange={(value) => handleQuillChange(value, 'activities_itinerary')}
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
              name="activities_price"
              value={formData.activities_price}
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
              name="activities_destination"
              value={formData.activities_destination}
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
              name="activities_duration"
              value={formData.activities_duration}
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
              name="activities_image_url"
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
            Update Changes
          </button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default EditActivities;
