import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MdClose } from 'react-icons/md';
import { toast } from 'react-toastify';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../api/api';

const EditRooms = ({ showEditRoom, setShowEditRoom, formData, setFormData, roomId, setReloadTrigger }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Toggle room availability status
  const toggleActiveStatus = () => {
    setFormData(prev => ({ ...prev, room_availability: !prev.room_availability }));
  };

  console.log(formData);
  console.log(formData.room_availability_remarks)
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const dataToSend = {
      roomTypeId: formData.room_type_id,
      roomNumber: formData.room_number,
      roomAvailability: formData.room_availability,
      roomAvailabilityRemarks: formData.room_availability_remarks
    };

    try {
      await api.put(`/api/admin/update-room/${roomId}`, dataToSend);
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
      onClick={showEditRoom ? (e) => e.target === e.currentTarget && setShowEditRoom(false) : undefined}
      style={{
        backdropFilter: showEditRoom ? 'blur(5px)' : 'blur(0px)',
        pointerEvents: showEditRoom ? 'auto' : 'none',
        transition: showEditRoom ? 'all 300ms' : 'none', 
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
            {/* Room Number  */}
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


            {/* Room Availability*/}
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
            
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Room Status Remarks
              </label>
              <input
                type="text"
                id="roomAvailabilityRemarks"
                name="room_availability_remarks"
                value={formData.room_availability_remarks}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
                required
                placeholder="Enter Room status remarks...."
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="px-6 py-3 bg-gray-100 text-gray-500 font-semibold text-lg rounded-lg shadow-md hover:bg-customCyan focus:outline-none focus:ring-2 focus:ring-customCyan"
              disabled={loading || !formData.room_number}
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