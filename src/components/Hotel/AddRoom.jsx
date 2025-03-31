import React, { useState, useEffect } from 'react';
import { MdClose } from 'react-icons/md';
import { toast } from 'react-toastify';
import api from '../../api/api';
import axios from 'axios';
const AddRoom = ({ showAddRoom, setShowAddRoom, setReloadTrigger, vendorId }) => {
  const [hotels, setHotels] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    hotel_id: '',
    room_type_id: '',
    room_number: '',
  });

  console.log(vendorId)

  // Fetch hotels on component mount
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get(`/api/admin/get-vendor-hotel/${vendorId}`);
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
          const response = await api.get(`/api/admin/vendor/room-types/${vendorId}`);
          console.log(response.data);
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

    const dataToSend={
        roomTypeId: formData.room_type_id,
        roomNumber: formData.room_number
    }

    try {
      await api.post('/api/admin/create-room', dataToSend);
      setSuccess('Room added successfully!');
      setFormData({
        room_type_id: '',
        room_number: '',
      });
      // Trigger reload of the room list
      setReloadTrigger(prev => !prev);
      setShowAddRoom(false);
      toast.success("Room added successfully!");
    } catch (error) {
      setError('Error adding room: ' + error);
      toast.error("Error adding room: " + error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!showAddRoom) return null;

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
        ${showAddRoom ? "opacity-100 visible" : "opacity-0 invisible"}
      `}
      onClick={showAddRoom ? (e) => e.target === e.currentTarget && setShowAddRoom(false) : undefined}
      style={{
        backdropFilter: showAddRoom ? 'blur(5px)' : 'blur(0px)',
        pointerEvents: showAddRoom ? 'auto' : 'none',
        transition: showAddRoom ? 'all 300ms' : 'none', 
      }}
    >
      <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
        <button
          onClick={() => setShowAddRoom(false)}
          className="absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full"
        >
          <MdClose />
        </button>

        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4 border-customCyan">
          Add New Room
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

            {/* Room Type Selection (Appears only when hotel is selected) */}
            {formData.hotel_id && (
              <div>
                <label className="block text-lg font-semibold text-gray-800">
                  Select Room Type
                </label>
                <select
                  name="room_type_id"
                  value={formData.room_type_id}
                  onChange={handleChange}
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                  required
                >
                  <option value="">Select a room type</option>
                  {roomTypes
                    .filter(type => type.hotelId === parseInt(formData.hotel_id))
                    .map(type => (
                      <option key={type.roomTypeId} value={type.roomTypeId}>
                        {type.roomType}
                      </option>
                    ))}
                </select>
              </div>
            )}

            {/* Room Number (Appears only when both hotel and room type are selected) */}
            {formData.hotel_id && formData.room_type_id && (
              <div>
                <label className="block text-lg font-semibold text-gray-800">
                  Room Number
                </label>
                <input
                  type="text"
                  id="roomNumber"
                  name="room_number"
                  value={formData.room_number}
                  onChange={handleChange}
                  className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                  required
                  placeholder="Enter room number"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="px-6 py-3 bg-gray-100 text-gray-500 font-semibold text-lg rounded-lg shadow-md hover:bg-customCyan focus:outline-none focus:ring-2 focus:ring-customCyan"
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