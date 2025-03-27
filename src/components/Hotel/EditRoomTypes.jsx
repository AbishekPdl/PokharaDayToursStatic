import React from 'react';
import axios from 'axios';
import { toast } from "react-toastify";
import { MdClose } from 'react-icons/md';

const EditRoomTypes = ({showEditRoomType, setShowEditRoomType, roomTypeId, formData, setFormData, setReloadTrigger}) => {

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    const roomTypesData = {
      roomType: formData.room_type,
      roomDescription: formData.room_description,
      roomPrice: formData.room_price,
      roomCapacity: formData.room_capacity,
      roomImageUrl: formData.room_image instanceof File ? "" : formData.room_image || "",
    };

    formDataToSend.append("roomTypeData", JSON.stringify(roomTypesData));

    if (formData.room_image && formData.room_image instanceof File) {
      formDataToSend.append("file", formData.room_image);
    }

    try {
      const response = await axios.put(
        `http://localhost:8086/api/admin/update-room-types/${roomTypeId}`,
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success("Room type updated successfully!");
      setShowEditRoomType(false);
      setReloadTrigger((prev) => !prev);
    } catch (error) {
      console.error("Failed to update room type:", error);
      toast.error("Failed to update room type. Try again.");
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
      bg-black/15 
      bg-opacity-50 
      transition-all 
      duration-300 
      ${showEditRoomType 
        ? 'opacity-100 visible' 
        : 'opacity-0 invisible'}
    `}
    onClick={showEditRoomType  ? (e) => e.target === e.currentTarget && setShowEditRoomType(false) : undefined}
    style={{
      backdropFilter: showEditRoomType  ? 'blur(5px)' : 'blur(0px)',
      pointerEvents: showEditRoomType  ? 'auto' : 'none',
      transition: showEditRoomType  ? 'all 300ms' : 'none', 
    }}
    >
      <div className="lg:m-5 p-5 pt-6 bg-white shadow-2xl rounded-lg border border-customBlue w-full max-w-[90%] md:max-w-[800px] relative max-h-[75vh] lg:max-h-full overflow-y-auto">
        <button
          onClick={() => setShowEditRoomType(false)}
          className="absolute top-3 right-3 transition-transform duration-200 hover:scale-90 hover:bg-gray-200 p-2 rounded-full"
        >
          <MdClose />
        </button>

        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-6 pb-2 border-b-4 border-customCyan">
          Edit Room Type Details
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Room Type */}
            <div>
              <label htmlFor="roomType" className="block text-lg font-semibold text-gray-800">
                Room Type:
              </label>
              <input
                type="text"
                id="roomType"
                name="room_type"
                value={formData.room_type}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="roomDescription" className="block text-lg font-semibold text-gray-800">
                Room Description:
              </label>
              <input
                type="text"
                id="roomDescription"
                name="room_description"
                value={formData.room_description}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
              />
            </div>

            {/* Room Price */}
            <div>
              <label htmlFor="roomPrice" className="block text-lg font-semibold text-gray-800">
                Room Price:
              </label>
              <input
                type="number"
                id="roomPrice"
                name="room_price"
                value={formData.room_price}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
              />
            </div>

            {/* Room Capacity */}
            <div>
              <label htmlFor="roomCapacity" className="block text-lg font-semibold text-gray-800">
                Room Capacity:
              </label>
              <input
                type="number"
                id="roomCapacity"
                name="room_capacity"
                value={formData.room_capacity}
                onChange={handleChange}
                required
                className="mt-1 block w-full p-3 border border-gray-500 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-customCyan"
              />
            </div>

            {/* Room Image */}
            <div>
              <label htmlFor="roomImage" className="block text-lg font-semibold text-gray-800">
                Room Image:
              </label>
              <input
                type="file"
                id="roomImage"
                name="room_image"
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
              Update Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRoomTypes;