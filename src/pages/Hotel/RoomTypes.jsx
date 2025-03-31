import React, { useState, useEffect } from "react";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import { Plus } from "lucide-react";
import Confirm from "../../components/Confirm";
import { toast } from "react-toastify";
import AddRoomTypes from "../../components/Hotel/AddRoomTypes";
import EditRoomTypes from "../../components/Hotel/EditRoomTypes";
import HotelRoomTypesTable from "../../components/Hotel/HotelRoomTypesTable";
import api from "../../api/api";
import { set } from "react-hook-form";

const RoomTypes = () => {
  const [showAddRoomType, setShowAddRoomType] = useState(false);
  const [updateRoomTypeId, setUpdateRoomTypeId] = useState(null);
  const [showEditRoomType, setShowEditRoomType] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [roomTypes, setRoomTypes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedRoomTypeId, setSelectedRoomTypeId] = useState(null);
  const [updatedVendorId, setUpdatedVendorId] = useState(null);
  const [updateFormData, setUpdateFormData] = useState({
    hotel_id: "",
    room_type: "",
    room_description: "",
    room_price: "",
    room_image: null,
    room_capacity: "",
  });
  
  
  localStorage.getItem('user');
  const user = JSON.parse(localStorage.getItem('user'));
  console.log(user.vendorId);

  useEffect(() => {
    const fetchRoomTypes = async () => {
      try {
        const response = await api.get(
          `/api/admin/vendor/room-types/${user.vendorId}`
        );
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

  const confirmDelete = async (roomTypeId) => {
    console.log("confirmDelete called with Room Type Id:", roomTypeId);
    console.log("selectedHotelId state:", selectedRoomTypeId);

    if (!roomTypeId) {
      const errorMsg = "Invalid hotel ID. Cannot delete.";
      toast.error(errorMsg);
      return;
    }

    try {
      console.log("Attempting to delete RoomType with ID:", roomTypeId);
      const response = await api.delete(
        `/api/admin/delete-room-types/${roomTypeId}`
      );
      console.log(response);
      if (response.status === 200) {
        const successMsg = "Room deleted successfully!";
        console.log(successMsg);
        toast.success(successMsg);
        setShowConfirm(false);
        setSelectedRoomTypeId(null);
        setReloadTrigger((prev) => !prev);
      }
    } catch (error) {
      console.error("Delete error:", error);

      if (error.response) {
        const errorMsg = error.response.data?.message;
        toast.error(errorMsg);
        setShowConfirm(false);
      } else if (error.request) {
        console.error("No response received:", error.request);
        toast.error("No response from server - please check your connection");
      } else {
        console.error("Error message:", error.message);
        toast.error(`Error: ${error.message}`);
      }
    }
  };

  const handleDelete = (roomTypeId) => {
    console.log("Delete initiated for Room Type:", roomTypeId);
    setShowConfirm(true);
    setSelectedRoomTypeId(roomTypeId);
  };

  if (loading) return <Loading />;
  if (error) {
    return (
      <>
        <Loading />
        <p className="text-center text-red-500 font-medium flex  justify-center ">
          Error fetching tour RoomTypes: {error}
        </p>
      </>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className="lg:pt-2 pt-20">
        <Header category="Dashboard" title="Room Types" />
        <button
          className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
          onClick={() => setShowAddRoomType(true)}
        >
          <Plus className="mr-2" size={18} />
          Add Room Type
        </button>
      </div>

      <AddRoomTypes
        showAddRoomType={showAddRoomType}
        setShowAddRoomType={setShowAddRoomType}
        setReloadTrigger={setReloadTrigger}
        vendorId={user.vendorId}
      />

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
          setShowConfirm={setShowConfirm}
        />
      </div>
      {showConfirm && (
        <Confirm
          confirmId={selectedRoomTypeId}
          message="Are you sure you want to delete this Room Type?"
          onConfirm={() => confirmDelete(selectedRoomTypeId)}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
};

export default RoomTypes;
