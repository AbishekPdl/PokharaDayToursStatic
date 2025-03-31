import React, { useState, useEffect } from 'react';
import api from '../../api/api';
// import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {toast} from "react-toastify"
import { MdClose } from 'react-icons/md';
const AddHotels = ({showAddHotel, setShowAddHotel, setReloadTrigger}) => {
  localStorage.getItem('user');
  const user = JSON.parse(localStorage.getItem('user'));
  console.log(user.vendorId);
  const [formData, setFormData] = useState({
    hotel_name: '',
    hotel_description: '',
    hotel_price: '',
    hotel_image_url: '',
    hotel_destination: '',
    hotel_contact: '',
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
    const hotelData = {
      hotelName: formData.hotel_name,
      hotelDescription: formData.hotel_description,
      hotelPrice: formData.hotel_price,
      hotelDestination: formData.hotel_destination,
      hotelContact: formData.hotel_contact,
      vendor_id: user?.vendorId,
    };
    console.log(formDataToSend);
    console.log(formData);
    // Convert object to JSON string
    formDataToSend.append("hotelsData", JSON.stringify(hotelData)); 
    
    // Append the image file (Ensure formData hotel_image_url is a File object)
    if (formData.hotel_image_url instanceof File) {
      formDataToSend.append("file", formData.hotel_image_url);
    } else {
      console.error("No valid file selected");
      return;
    }

    try{

      const response = await api.post("/api/admin/create-hotel", formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data', 
        },
      });
        console.log(response);
        toast.success("Hotel Added successfully");
        setFormData({
          hotel_name: '',
          hotel_description: '',
          hotel_price: '',
          hotel_image_url: '',
          hotel_destination: '',
          hotel_contact: '',
        })
        setReloadTrigger(prev=>!prev);

    }catch(e){
      console.log(e);
      toast.error("Faild to Add Activities try again later....."); 
    }
    console.log(formData);
  };

  useEffect(() => {
    if (showAddHotel) {
      document.body.style.overflow = 'hidden'; 
    } else {
      document.body.style.overflow = 'auto';
    }
  
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showAddHotel]);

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
      ${showAddHotel 
        ? 'opacity-100 visible' 
        : 'opacity-0 invisible'}
    `}
    onClick={showAddHotel ? (e) => e.target === e.currentTarget && setShowAddHotel(false) : undefined}
    style={{
      backdropFilter: showAddHotel ? 'blur(5px)' : 'blur(0px)',
      pointerEvents: showAddHotel ? 'auto' : 'none',
      transition: showAddHotel ? 'all 300ms' : 'none', 
    }}
    >

    <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
      <button onClick={()=>setShowAddHotel(false)} 
      className='absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full'><MdClose/>
      </button>

      {/* TITLE - More Visible */}
      <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4  border-customCyan">
        Add New Hotel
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
            Add Hotel
          </button>
        </div>
      </form>
    </div>
    </div>
  );
};

export default AddHotels;
