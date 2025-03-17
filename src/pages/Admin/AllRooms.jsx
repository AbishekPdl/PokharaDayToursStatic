import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import { Plus } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import Confirm from "../../components/Confirm";
import { toast } from "react-toastify";
import EditRooms from "../../components/Hotel/EditRooms";
import AddRoom from "../../components/Hotel/AddRoom";
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
 
const AllRooms = () => {
    const [showAddRoom, setShowAddRoom] = useState(false);
    
    const [updateRoomId, setUpdateRoomId] = useState(null);
    const [showEditRoom, setShowEditRoom] = useState(false);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [room, setRoom] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState(null);
    const [hotels, setHotels] = useState([]);
    const [updateFormData, setUpdateFormData] = useState({
      room_type_id: '',
      room_id:'',
      room_number: '',
      room_availability:'',
    });

  
    useEffect(() => {
      
      const fetchRooms = async () => {
        try {
          const response = await axios.get("http://localhost:8086/api/v1/rooms");
          setRoom(response.data);
          console.log(response.data);
        } catch (error) {
          setError("Error fetching room types");
          console.log(error);
        } finally {
          setLoading(false);
        }
      };

      fetchRooms();
    }, [reloadTrigger]);

  console.log(room)

  if (loading) return <Loading />;
  if (error) {
    return(
      <>
      <Loading />
      <p className="text-center text-red-500 font-medium flex  justify-center ">Error fetching tour Rooms: {error}</p>
      </>
    )
  };


    return (
        <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
          <div className="lg:pt-2 pt-20">
            <Header category="Dashboard" title="Room s" />
            <button className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
              onClick={() => setShowAddRoom(true)}>
              <Plus className="mr-2" size={18} />
              Add Room 
            </button>
          </div>
      
          <AddRoom showAddRoom={showAddRoom} setShowAddRoom={setShowAddRoom} setReloadTrigger={setReloadTrigger} />
      
          <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
            <table className="min-w-full table-auto border-collapse">
              <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
                <tr>
                  <th className="px-6 py-3 border-b text-center">SN.</th>
                  <th className="px-6 py-3 border-b text-center">Hotel Name</th>
                  <th className="px-6 py-3 border-b text-center">Room Type</th>
                  <th className="px-6 py-3 border-b text-center">Room Number</th>
                  <th className="px-6 py-3 border-b text-center">Room Availability</th>
                  <th className="px-6 py-3 border-b text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {room.map((room, index) => (
                  <tr key={room.roomId} className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                    <td className="px-6 py-3 border-b text-center">{index + 1}</td>
                    <td className="px-6 py-3 border-b text-center">{room.roomType.hotels.hotelName}</td>
                    <td className="px-6 py-3 border-b text-center">{room.roomType.roomType}</td>
                    <td className="px-6 py-3 border-b text-center">{room.roomNumber}</td>
                    <td className="px-6 py-3 border-b text-center">
                      <div className="flex items-center justify-center gap-2">
                        {room.roomAvailability ? (
                          <FaCheckCircle className="text-green-500" size={18} />
                        ) : (
                          <FaTimesCircle className="text-red-500" size={18} />
                        )}
                        <span>{room.roomAvailability ? "Available" : "Unavailable"}</span>
                      </div>
              </td>
                    <td className="px-6 py-3 border-b text-center">
                      <div className="flex justify-center gap-4">
                      <button 
                        onClick={() => {
                          setUpdateFormData({
                            room_id: room.roomId,
                            room_number: room.roomNumber,
                            room_availability: room.roomAvailability,
                            room_type_id: room.roomId,
                          });
                          setUpdateRoomId(room.roomId);
                          setShowEditRoom(true);
                        }} 
                        className="text-blue-500 hover:text-blue-700 transition"
                      >
                        <Pencil size={18} />
                      </button>

                            {/* Edit Room  Modal */}
                          <EditRooms
                            showEditRoom={showEditRoom}
                            setShowEditRoom={setShowEditRoom}
                            formData={updateFormData}
                            setFormData={setUpdateFormData}
                            roomId={updateRoomId}
                            setReloadTrigger={setReloadTrigger}
                          />     

                        <button onClick={() => handleDelete(room.roomId)} className="text-red-500 hover:text-red-700 transition">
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

export default AllRooms;
