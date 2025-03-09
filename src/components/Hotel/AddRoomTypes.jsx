import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';
import { toast } from 'react-toastify';

const AddRoomTypes = ({ showAddRoomType, setShowAddRoomType, setReloadTrigger }) => {
  const [hotels, setHotels] = useState([]);
  const [formData, setFormData] = useState({
    hotel_id: '',
    room_type: '',
    room_description: '',
    room_price: '',
    room_image: null,
    room_capacity: '',
  });

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await axios.get('http://localhost:8086/api/v1/hotels');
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    setFormData(prev => ({
      ...prev,
      room_image: e.target.files[0]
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

    // Convert object to JSON string
    formDataToSend.append("roomTypeData", JSON.stringify(roomData)); 
    
    // Append the image file
    if (formData.room_image instanceof File) {
      formDataToSend.append("file", formData.room_image);
    } else {
      console.error("No valid file selected");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8086/api/v1/room-types/create", 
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
      setShowAddRoom(false);
    } catch (e) {
      console.log(e);
      toast.error("Failed to Add Room. Please try again later..."); 
    }
  };

  if (!showAddRoomType) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-semibold text-gray-800">Add Room Type</h2>
          <button
            onClick={() => setShowAddRoomType(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Select Hotel
            </label>
            <select
              name="hotel_id"
              value={formData.hotel_id}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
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

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Room Type
            </label>
            <input
              type="text"
              name="room_type"
              value={formData.room_type}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
              required
              placeholder="e.g., Deluxe, Suite, Standard"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="room_description"
              value={formData.room_description}
              onChange={handleInputChange}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
              required
              rows="3"
              placeholder="Room description..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Price per Night
              </label>
              <input
                type="number"
                name="room_price"
                value={formData.room_price}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
                required
                min="0"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Room Capacity
              </label>
              <input
                type="number"
                name="room_capacity"
                value={formData.room_capacity}
                onChange={handleInputChange}
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
                required
                min="1"
              />
            </div>
          </div>



          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Room Image
            </label>
            <input
              type="file"
              name="room_image"
              onChange={handleImageChange}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-cyan-500"
              accept="image/*"
              required
            />
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => setShowAddRoomType(false)}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-white bg-cyan-500 rounded-md hover:bg-cyan-600"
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