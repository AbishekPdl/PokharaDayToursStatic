import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { MdClose } from 'react-icons/md';
import api from '../../api/api';
const AddRoomTypes = ({ showAddRoomType, setShowAddRoomType, setReloadTrigger, vendorId }) => {
  const [hotels, setHotels] = useState([]);
  const [formData, setFormData] = useState({
    hotel_id: '',
    room_type: '',
    room_description: '',
    room_price: '',
    room_image: null,
    room_capacity: '',
  });
console.log(vendorId)
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get(`/api/admin/get-vendor-hotel/${vendorId}`);
        setHotels(response.data);
      } catch (error) {
        console.error('Error fetching hotels:', error);
        toast.error('Failed to fetch hotels');
      }
    };

    if (showAddRoomType) {
      fetchHotels();
    }
  }, [showAddRoomType]);

  useEffect(() => {
    if (showAddRoomType) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showAddRoomType]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "file" ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    const roomData = {
      hotelId: formData.hotel_id,
      roomType: formData.room_type,
      roomDescription: formData.room_description,
      roomPrice: formData.room_price,
      roomCapacity: formData.room_capacity,
    };

    formDataToSend.append("roomTypeData", JSON.stringify(roomData));

    if (formData.room_image instanceof File) {
      formDataToSend.append("file", formData.room_image);
    } else {
      console.error("No valid file selected");
      return;
    }

    try {
      const response = await api.post(
        "/api/admin/create-room-types",
        formDataToSend,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      console.log(response);
      toast.success("Room Added successfully");
      setFormData({
        hotel_id: '',
        room_type: '',
        room_description: '',
        room_price: '',
        room_capacity: '',
        room_image: null,
      });
      setReloadTrigger(prev => !prev);
      setShowAddRoomType(false);
    } catch (e) {
      console.log(e);
      toast.error("Failed to Add Room. Please try again later...");
    }
  };

  return (
    <div
      className={`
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
        ${showAddRoomType ? "opacity-100 visible" : "opacity-0 invisible"}
      `}
      onClick={showAddRoomType ? (e) => e.target === e.currentTarget && setShowAddRoomType(false) : undefined}
      style={{
        backdropFilter: showAddRoomType ? 'blur(5px)' : 'blur(0px)',
        pointerEvents: showAddRoomType ? 'auto' : 'none',
        transition: showAddRoomType ? 'all 300ms' : 'none', 
      }}
    >
      <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
        <button
          onClick={() => setShowAddRoomType(false)}
          className="absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full"
        >
          <MdClose />
        </button>

        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4 border-customCyan">
          Add New Room Type
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Hotel Selection */}
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Select Hotel
              </label>
              <select
                name="hotel_id"
                value={formData.hotel_id}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                required
              >
                <option value="">Select a hotel</option>
                {hotels.map(hotel => (
                  <option key={hotel.hotelId} value={hotel.hotelId}>
                    {hotel.hotelName}
                  </option>
                ))}
              </select>
            </div>

            {/* Room Type */}
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Room Type
              </label>
              <input
                type="text"
                name="room_type"
                value={formData.room_type}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                required
                placeholder="e.g., Deluxe, Suite, Standard"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Description
              </label>
              <textarea
                name="room_description"
                value={formData.room_description}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                required
                rows="3"
                placeholder="Room description..."
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Price per Night
              </label>
              <input
                type="number"
                name="room_price"
                value={formData.room_price}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                required
                min="0"
              />
            </div>

            {/* Room Capacity */}
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Room Capacity
              </label>
              <input
                type="number"
                name="room_capacity"
                value={formData.room_capacity}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                required
                min="1"
              />
            </div>

            {/* Room Image */}
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Room Image
              </label>
              <input
                type="file"
                name="room_image"
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                accept="image/*"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="px-6 py-3 bg-gray-100 text-gray-500 font-semibold text-lg rounded-lg shadow-md hover:bg-customCyan focus:outline-none focus:ring-2 focus:ring-customCyan"
            >
              Add Room Type
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRoomTypes;