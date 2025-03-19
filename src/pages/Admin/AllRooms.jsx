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
import HotelRoomTypesTable from "../../components/Hotel/HotelRoomTypesTable";
 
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

    const handleDelete = () =>{
      setShowConfirm(true);
      setSelectedRoomId(updateRoomId);
    }

  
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

            <EditRooms
                            showEditRoom={showEditRoom}
                            setShowEditRoom={setShowEditRoom}
                            formData={updateFormData}
                            setFormData={setUpdateFormData}
                            roomId={updateRoomId}
                            setReloadTrigger={setReloadTrigger}
                          />     

            <HotelRoomTypesTable  room={room} setUpdateFormData={setUpdateFormData} setUpdateRoomId={setUpdateRoomId} setShowEditRoom={setShowEditRoom} handleDelete={handleDelete}/>
          </div>
        </div>
      );
};

export default AllRooms;
