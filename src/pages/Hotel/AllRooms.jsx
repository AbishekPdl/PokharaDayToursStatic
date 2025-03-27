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
import HotelRoomsTable from "../../components/Hotel/HotelRoomsTable"; 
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
    const [updateFormData, setUpdateFormData] = useState({
      room_type_id: '',
      room_id:'',
      room_number: '',
      room_availability:'',
      room_availability_remarks:'',
    });

    useEffect(() => {
      
      const fetchRooms = async () => {
        try {
          const response = await axios.get("http://localhost:8086/api/admin/get-all-rooms");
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

    const confirmDelete = async (roomId) => {
      console.log('confirmDelete called with roomId:', roomId);
      console.log('selectedHotelId state:', selectedRoomId);
    
      if (!roomId) {
        const errorMsg = "Invalid Room ID. Cannot delete.";
        toast.error(errorMsg);
        return;
      }
    
      try {
        console.log("Attempting to delete Room with ID:", roomId);
        const response = await axios.delete(`http://localhost:8086/api/admin/delete-room/${roomId}`);
    
        if (response.status === 200) {
          const successMsg = "Room deleted successfully!";
          console.log(successMsg);
          toast.success(successMsg);
          setShowConfirm(false);
          setSelectedRoomId(null);
          setReloadTrigger(prev => !prev);
        }
      } catch (error) {
        console.error('Delete error:', error);
    
        if (error.response) {
    
          const errorMsg = error.response.data?.message      
          toast.error(errorMsg);
          setShowConfirm(false);
        } else if (error.request) {
          console.error('No response received:', error.request);
          toast.error('No response from server - please check your connection');
        } else {
          console.error('Error message:', error.message);
          toast.error(`Error: ${error.message}`);
        }
      }
    };
    
    const handleDelete = (roomId) => {
      console.log('Delete initiated for Room:', roomId);
      setShowConfirm(true);
      setSelectedRoomId(roomId);
    };
      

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
            <HotelRoomsTable  
            room={room} 
            setUpdateFormData={setUpdateFormData} 
            setUpdateRoomId={setUpdateRoomId} 
            setShowEditRoom={setShowEditRoom} 
            handleDelete={handleDelete}
            setShowConfirm={setShowConfirm} 
            />
  
          </div>
          {showConfirm && (
          <Confirm
            confirmId={selectedRoomId}
            message="Are you sure you want to delete this Room?"
            onConfirm={() => confirmDelete(selectedRoomId)}
            onCancel={() => setShowConfirm(false)}
          />)}
        </div>
      );
};

export default AllRooms;
