import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MdClose } from 'react-icons/md';
import { toast } from 'react-toastify';
import { X, User, Mail, Briefcase, ChevronDown, CheckCircle2, AlertCircle} from 'lucide-react';


const EditRooms = ({ showEditRoom, setShowEditRoom, formData, setFormData, roomId, setReloadTrigger }) => {
  const [hotels, setHotels] = useState([]);
  const [roomTypes, setRoomTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch hotels and room types on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const hotelsResponse = await axios.get('http://localhost:8086/api/v1/hotels');
        setHotels(hotelsResponse.data);

        const roomTypesResponse = await axios.get('http://localhost:8086/api/v1/room-types');
        setRoomTypes(roomTypesResponse.data);
      } catch (error) {
        setError('Error fetching data');
        console.error(error);
      }
    };

    if (showEditRoom) {
      fetchData();
    }
  }, [showEditRoom]);

  const toggleActiveStatus = () => {
    setFormData(prev => ({ ...prev, room_availability: !prev.room_availability }));
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Reset room_type_id when hotel changes
    if (name === 'hotel_id') {
      setFormData(prev => ({ ...prev, room_type_id: '' }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const dataToSend = {
      roomTypeId: formData.room_type_id,
      roomNumber: formData.room_number,
      roomAvailability: formData.room_availability
    };

    try {
      await axios.put(`http://localhost:8086/api/v1/rooms/update/${roomId}`, dataToSend);
      toast.success("Room updated successfully!");
      setReloadTrigger(prev => !prev);
      setShowEditRoom(false);
    } catch (error) {
      setError('Error updating room: ' + error);
      toast.error("Error updating room: " + error);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!showEditRoom) return null;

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
        ${showEditRoom ? "opacity-100 visible" : "opacity-0 invisible"}
      `}
      style={{
        backdropFilter: showEditRoom ? "blur(5px)" : "blur(0px)",
        pointerEvents: showEditRoom ? "auto" : "none",
      }}
    >
      <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
        <button
          onClick={() => setShowEditRoom(false)}
          className="absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full"
        >
          <MdClose />
        </button>

        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4 border-customCyan">
          Edit Room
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

            {/* Room Availability */}
            <div className="space-y-1">
              <label className="block text-lg font-semibold text-gray-800">
                Room Availability
              </label>
              <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2">
                  {formData.room_availability ? (
                    <CheckCircle2 className="text-green-500" size={20} />
                  ) : (
                    <AlertCircle className="text-red-500" size={20} />
                  )}
                  <span className="text-sm font-medium">
                    {formData.room_availability ? 'Available' : 'Unavailable'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleActiveStatus}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.room_availability ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.room_availability ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="px-6 py-3 bg-gray-100 text-gray-500 font-semibold text-lg rounded-lg shadow-md hover:bg-customCyan focus:outline-none focus:ring-2 focus:ring-customCyan"
              disabled={loading || !formData.hotel_id || !formData.room_type_id || !formData.room_number}
            >
              {loading ? 'Updating...' : 'Update Room'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRooms;