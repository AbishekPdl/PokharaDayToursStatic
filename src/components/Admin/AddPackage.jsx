import React, { useState, useEffect } from 'react';
import api from '../../api/api';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {toast} from "react-toastify"
import { MdClose } from 'react-icons/md';
const AddPackage = ({showAddPackage, setShowAddPackage, setReloadTrigger}) => {
  const [formData, setFormData] = useState({
    package_title: '',
    package_description: '',
    package_price: '',
    package_duration: '',
    destination: '',
    tour_image_url: '',
    package_itinerary: '',
    package_titleDescription:'',
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "file" ? (files.length > 0 ? files[0] : null) : value,
    }));
  };


  const handleQuilChange = (value, name) => {
    setFormData(prev => ({
      ...prev,
      [name]: value || '' 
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
      destination: formData.destination,
      itinerary: formData.package_itinerary,
      packageTitleDescription:formData.package_titleDescription,
    };
    console.log(formDataToSend);
    
    // Convert object to JSON string
    formDataToSend.append("packageData", JSON.stringify(packageData)); 
    
    // Append the image file (Ensure formData.tour_image_url is a File object)
    if (formData.tour_image_url instanceof File) {
      formDataToSend.append("file", formData.tour_image_url);
    } else {
      console.error("No valid file selected, Please Selecet the file");
      toast.error("No valid file selected, Please Selecet the file")
      return;
    }

    try{

      const response = await api.post("/api/super-admin/tour-create", formDataToSend, {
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
          destination: '',
          tour_image_url: '',
          package_itinerary: '',
          package_titleDescription:'',
        })
        setReloadTrigger(prev=>!prev);

    }catch(e){
      console.log(e);
      toast.error("Faild to add packages try again later....."); 
    }
    console.log(formData);
  };

  useEffect(() => {
    if (showAddPackage) {
      document.body.style.overflow = 'hidden'; 
    } else {
      document.body.style.overflow = 'auto';
    }
  
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showAddPackage]);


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
      ${showAddPackage 
        ? 'opacity-100 visible' 
        : 'opacity-0 invisible'}
    `}
    onClick={showAddPackage  ? (e) => e.target === e.currentTarget && setShowAddPackage(false) : undefined}
    style={{
      backdropFilter: showAddPackage  ? 'blur(5px)' : 'blur(0px)',
      pointerEvents: showAddPackage  ? 'auto' : 'none',
      transition: showAddPackage  ? 'all 300ms' : 'none', 
    }} 
    >

    <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
      <button onClick={()=>setShowAddPackage(false)} 

      className='absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full'><MdClose/></button>

      {/* TITLE - More Visible */}
      <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4  border-customCyan">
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

              {/* Package title Description */}
          <div>
            <label htmlFor="packageTitleDescription" className="block text-lg font-semibold text-gray-800">Title Description:</label>
            <textarea
            rows={3}
              type="text"
              id="packageTitleDescription"
              name="package_titleDescription"
              value={formData.package_titleDescription}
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
              name="package_description"
              value={formData.package_description ||''}
              onChange={(value) => handleQuilChange(value, 'package_description')}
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
              value={formData.package_itinerary || ''}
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
              min={0}
              id="price"
              name="package_price"
              value={formData.package_price}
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
              min={1}
              id="destination"
              name="destination"
              value={formData.destination}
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
              min={1}
              name="package_duration"
              value={formData.package_duration}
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
    </div>
  );
};

export default AddPackage;
