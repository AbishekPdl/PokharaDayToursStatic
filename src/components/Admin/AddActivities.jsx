import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {toast} from "react-toastify"
import { MdClose } from 'react-icons/md';
import api from '../../api/api';
const AddActivities = ({showAddActivities, setShowAddActivities , setReloadTrigger}) => {
  const [formData, setFormData] = useState({
    activities_title: '',
    activities_description: '',
    activities_price: '',
    activities_duration: '',
    activities_destination: '',
    activities_image_url: '',
    activities_itinerary: '',
    activities_titleDescription:'',
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
  
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "file" ? files[0] : value,
    }));
  };


  const handleQuilChange = (value, name) => {
    setFormData(prev => ({
      ...prev,
      [name]: value || '' // Ensure we never set undefined
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();


    const formDataToSend = new FormData();
    const activitiesData = {
      activitiesTitle: formData.activities_title,
      activitiesDescription: formData.activities_description,
      activitiesPrice: formData.activities_price,
      activitiesDuration: formData.activities_duration,
      activitiesDestination: formData.activities_destination,
      activitiesItinerary: formData.activities_itinerary,
      activitiesTitleDescription:formData.activities_titleDescription,
    };
    console.log(formDataToSend);
    console.log(formData);
    // Convert object to JSON string
    formDataToSend.append("activitiesData", JSON.stringify(activitiesData)); 
    
    // Append the image file (Ensure formData activities_image_url is a File object)
    if (formData.activities_image_url instanceof File) {
      formDataToSend.append("file", formData.activities_image_url);
    } else {
      console.error("No valid file selected");
      return;
    }

    try{

      const response = await api.post("/api/super-admin/activities-create", formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data', 
        },
      });
        console.log(response);
        toast.success("Activities Added successfully");
        setFormData({
            activities_title: '',
            activities_description: '',
            activities_price: '',
            activities_duration: '',
            activities_destination: '',
            activiities_image_url: '',
            activities_itinerary: '',
            activities_titleDescription:'',
        })
        setReloadTrigger(prev=>!prev);

    }catch(e){
      console.log(e);
      toast.error("Faild to Add Activities try again later....."); 
    }
    console.log(formData);
  };

  useEffect(() => {
    if (showAddActivities) {
      document.body.style.overflow = 'hidden'; 
    } else {
      document.body.style.overflow = 'auto';
    }
  
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showAddActivities]);

  return (
    <div className={`
      fixed 
      inset-0 
      z-50 
      flex 
      items-center 
      justify-center 
      bg-black 
      bg-opacity-50 
      transition-all 
      duration-300 
      ${showAddActivities 
        ? 'opacity-100 visible' 
        : 'opacity-0 invisible'}
    `}
    onClick={showAddActivities  ? (e) => e.target === e.currentTarget && setShowAddActivities(false) : undefined}
    style={{
      backdropFilter: showAddActivities  ? 'blur(5px)' : 'blur(0px)',
      pointerEvents: showAddActivities  ? 'auto' : 'none',
      transition: showAddActivities  ? 'all 300ms' : 'none', 
    }} 
    >

    <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
      <button onClick={()=>setShowAddActivities(false)} 
      className='absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full'><MdClose/>
      </button>

      {/* TITLE - More Visible */}
      <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4  border-customCyan">
        Add New Activities
      </h2>

      <form onSubmit={handleSubmit}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* activities Name */}
          <div>
            <label htmlFor="activitiesTitle" className="block text-lg font-semibold text-gray-800">Activities Title:</label>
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
            <textarea
            rows={4}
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
              onChange={(value) => handleQuilChange(value, 'activities_description')}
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
              onChange={(value) => handleQuilChange(value, 'activities_itinerary')}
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
              min={0}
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
            <label htmlFor="activitiesDestination" className="block text-lg font-semibold text-gray-800">Destination:</label>
            <input
              type="text"
              id="activitiesDestination"
              name="activities_destination"
              value={formData.activities_destination}
              onChange={handleChange}
              required
              className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
            />
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="activitiesDuration" className="block text-lg font-semibold text-gray-800">Duration (Days):</label>
            <input
              type="number"
              min={1}
              id="activitiesDuration"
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
            Add Activities
          </button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default AddActivities;
