import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const AddRoom = ({ showAddRoom, setShowAddRoom, setReloadTrigger }) => {
  const [hotels, setHotels] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    hotel_id: '',
    room_type_id: '',
    room_number: '',
    room_availability: 'Available'
  });

  // Fetch hotels on component mount
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await axios.get('http://localhost:8086/api/v1/hotels');
        setHotels(response.data);
      } catch (error) {
        setError('Error fetching hotels');
        console.error(error);
      }
    };

    if (showAddRoom) {
      fetchHotels();
    }
  }, [showAddRoom]);

  // Fetch room types when hotel is selected
  useEffect(() => {
    const fetchRoomTypes = async () => {
      if (formData.hotel_id) {
        try {
          const response = await axios.get(`http://localhost:8086/api/v1/room-types`);
          setRoomTypes(response.data);
          
        } catch (error) {
          setError('Error fetching room types');
          console.error(error);
        }
      } else {
        setRoomTypes([]);
      }
    };

    fetchRoomTypes();
  }, [formData.hotel_id]);


  console.log("Room Types",roomTypes);
  console.log("Hotels",hotels);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Reset room_type_id when hotel changes
    if (name === 'hotel_id') {
      setFormData(prev => ({ ...prev, room_type_id: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await axios.post('http://localhost:8086/api/rooms', formData);
      setSuccess('Room added successfully!');
      setFormData({
        hotel_id: '',
        room_type_id: '',
        room_number: '',
        room_availability: 'Available'
      });
      // Trigger reload of the room list
      setReloadTrigger(prev => !prev);
      
      // Close the modal after a short delay
      setTimeout(() => {
        setShowAddRoom(false);
      }, 2000);
    } catch (error) {
      setError('Error adding room: ' + (error.response?.data?.message || error.message));
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!showAddRoom) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white p-4 rounded-t-lg">
          <h2 className="text-xl font-semibold">Add New Room</h2>
          <button
            onClick={() => setShowAddRoom(false)}
            className="text-white hover:text-gray-200 transition"
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          
          {success && (
            <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              {success}
            </div>
          )}
          
{/* Hotel Selection */}
<div>
  <label>Select Hotel:</label>
  <select 
    name="hotel_id" 
    value={formData.hotel_id} 
    onChange={handleChange}
  >
    <option value="">-- Select Hotel --</option>
    {hotels.map((hotel) => (
      <option key={hotel.hotelId} value={hotel.hotelId}>
        {hotel.hotelName}
      </option>
    ))}
  </select>
</div>

{/* Room Type Selection (Appears only when hotel is selected) */}
{formData.hotel_id && (
  <div>
    <label>Select Room Type:</label>
    <select
      name="room_type_id"
      value={formData.room_type_id}
      onChange={handleChange}
    >
      <option value="">-- Select Room Type --</option>
      {roomTypes
        .filter(type => type.hotelId === parseInt(formData.hotel_id))
        .map((type) => (
          <option key={type.roomTypeId} value={type.roomTypeId}>
            {type.roomType}
          </option>
        ))}
    </select>
  </div>
)}
          {/* Room Details (Appears only when both hotel and room type are selected) */}
          {formData.hotel_id && formData.room_type_id && (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="room_number">
                  Room Number:
                </label>
                <input
                  type="text"
                  id="room_number"
                  name="room_number"
                  value={formData.room_number}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder="Enter room number"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="room_availability">
                  Room Availability:
                </label>
                <select
                  id="room_availability"
                  name="room_availability"
                  value={formData.room_availability}
                  onChange={handleChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  required
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
            </>
          )}
          
          <div className="flex items-center justify-end mt-6">
            <button
              type="button"
              onClick={() => setShowAddRoom(false)}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
              disabled={loading || !formData.hotel_id || !formData.room_type_id || !formData.room_number}
            >
              {loading ? 'Adding...' : 'Add Room'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRoom;