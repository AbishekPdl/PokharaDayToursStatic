import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import { Plus } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import Confirm from "../../components/Confirm";
import { toast } from "react-toastify";
import AddRoomTypes from "../../components/Hotel/AddRoomTypes";
import EditRoomTypes from "../../components/Hotel/EditRoomTypes";

 
const RoomTypes = () => {
    const [showAddRoomType, setShowAddRoomType] = useState(false);
    
    const [updateRoomTypeId, setUpdateRoomTypeId] = useState(null);
    const [showEditRoomType, setShowEditRoomType] = useState(false);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [roomTypes, setRoomTypes] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedRoomTypeId, setSelectedRoomTypeId] = useState(null);
    const [hotels, setHotels] = useState([]);
    const [updateFormData, setUpdateFormData] = useState({
      hotel_id: '',
      room_type: '',
      room_description: '',
      room_price: '',
      room_image: null,
      room_capacity: '',
    });

  
    useEffect(() => {
      
      const fetchRoomTypes = async () => {
        try {
          const response = await axios.get("http://localhost:8086/api/v1/room-types");
          setRoomTypes(response.data);
          console.log(response.data);
        } catch (error) {
          setError("Error fetching room types");
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

      fetchRoomTypes();
    }, [reloadTrigger]);

  

  if (loading) return <Loading />;
  if (error) {
    return(
      <>
      <Loading />
      <p className="text-center text-red-500 font-medium flex  justify-center ">Error fetching tour RoomTypes: {error}</p>
      </>
    )
  };


    return (
        <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
          <div className="lg:pt-2 pt-20">
            <Header category="Dashboard" title="Room Types" />
            <button className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
              onClick={() => setShowAddRoomType(true)}>
              <Plus className="mr-2" size={18} />
              Add Room Type
            </button>
          </div>
      
          <AddRoomTypes showAddRoomType={showAddRoomType} setShowAddRoomType={setShowAddRoomType} setReloadTrigger={setReloadTrigger} />
      
          <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
                <tr>
                  <th className="px-6 py-3 border-b text-center">SN.</th>
                  <th className="px-6 py-3 border-b text-center">Hotel</th>
                  <th className="px-6 py-3 border-b text-center">Room Type</th>
                  <th className="px-6 py-3 border-b text-center">Price</th>
                  <th className="px-6 py-3 border-b text-center">Capacity</th>
                  <th className="px-6 py-3 border-b text-center">Image</th>
                  <th className="px-6 py-3 border-b text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {roomTypes.map((roomType, index) => (
                  <tr key={roomType.roomTypeId} className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                    <td className="px-6 py-3 border-b text-center">{index + 1}</td>
                    <td className="px-6 py-3 border-b text-center">{roomType.hotels.hotelName}</td>
                    <td className="px-6 py-3 border-b text-center">{roomType.roomType}</td>
                    <td className="px-6 py-3 border-b text-center">{roomType.roomPrice}</td>
                    <td className="px-6 py-3 border-b text-center">{roomType.roomCapacity}</td>
                    <td className="px-6 py-3 border-b text-center">
                      <img src={`http://localhost:8086${roomType.roomImageUrl}`} alt={roomType.roomType} className="w-12 h-12 object-cover rounded-md mx-auto transition-all duration-300 transform hover:scale-110" />
                    </td>
                    <td className="px-6 py-3 border-b text-center">
                      <div className="flex justify-center gap-4">
                      <button 
                        onClick={() => {
                          setUpdateFormData({
                            hotel_id: roomType.hotelId,
                            room_type: roomType.roomType,
                            room_description: roomType.roomDescription,
                            room_price: roomType.roomPrice,
                            room_image: roomType.roomImageUrl,
                            room_capacity: roomType.roomCapacity,
                          });
                          setUpdateRoomTypeId(roomType.roomTypeId);
                          setShowEditRoomType(true);
                        }} 
                        className="text-blue-500 hover:text-blue-700 transition"
                      >
                        <Pencil size={18} />
                      </button>

                            {/* Edit Room Type Modal */}
                          <EditRoomTypes
                            showEditRoomType={showEditRoomType}
                            setShowEditRoomType={setShowEditRoomType}
                            formData={updateFormData}
                            setFormData={setUpdateFormData}
                            roomTypeId={updateRoomTypeId}
                            setReloadTrigger={setReloadTrigger}
                          />     

                        <button onClick={() => handleDelete(roomType.roomTypeId)} className="text-red-500 hover:text-red-700 transition">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
};

export default RoomTypes;
