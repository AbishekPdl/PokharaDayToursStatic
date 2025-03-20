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
import HotelRoomTypesTable from "../../components/Hotel/HotelRoomTypesTable";
 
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

  const handleDelete = ()=>{
    setShowConfirm(true);
    setSelectedRoomTypeId(id);
  }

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
          <EditRoomTypes
            showEditRoomType={showEditRoomType}
            setShowEditRoomType={setShowEditRoomType}
            formData={updateFormData}
            setFormData={setUpdateFormData}
            roomTypeId={updateRoomTypeId}
            setReloadTrigger={setReloadTrigger}
          /> 
        <HotelRoomTypesTable 
          roomTypes={roomTypes}
          setShowEditRoomType={setShowEditRoomType}
          setUpdateRoomTypeId={setUpdateRoomTypeId}
          setUpdateFormData={setUpdateFormData}
          handleDelete={handleDelete}
        />   
          </div>
        </div>
      );
};

export default RoomTypes;
