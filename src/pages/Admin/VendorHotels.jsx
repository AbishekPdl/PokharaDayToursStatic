import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import { Plus } from "lucide-react";
import AddHotels from "../../components/Hotel/AddHotels";
import { Pencil, Trash2, Hotel } from "lucide-react";
import EditHotels from "../../components/Hotel/EditHotels";
import Confirm from "../../components/Confirm";
import { toast } from "react-toastify";
import api from "../../api/api";
import AllVendorHotelsDisplay from "./AllVendorHotelsDisplay";
const VendorHotels = () => {
  const [showAddHotel, setShowAddHotel] = useState(false);
  const [updateVendorHotelId, setUpdatePackageId] = useState(null);
  const [showEditHotel, setShowEditHotel] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [vendorHotels, setVendorHotels] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [seLectedVendorHotelsId, setSeLectedVendorHotelsId] = useState(null);
  const [updateFormData, setUpdateFormData] = useState({
    hotel_name: "",
    hotel_description: "",
    hotel_price: "",
    hotel_image_url: "",
    hotel_destination: "",
    hotel_contact: "",
  });

  localStorage.getItem("user");
  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user.vendorId);
  const userRole = user.role;
  console.log(userRole);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await api.get(
          `/api/admin/get-vendor-hotel/${user.vendorId}`
        );
        setVendorHotels(response.data);
        console.log(response.data);
      } catch (error) {
        setError("Error fetching tour vendorHotels");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [reloadTrigger]);

  const confirmDelete = async (hotelId) => {
    console.log("confirmDelete called with hotelId:", hotelId);
    console.log("selectedHotelId state:", seLectedVendorHotelsId);

    if (!hotelId) {
      const errorMsg = "Invalid hotel ID. Cannot delete.";
      toast.error(errorMsg);
      return;
    }

    try {
      console.log("Attempting to delete hotel with ID:", hotelId);
      const response = await api.delete(`/api/v1/hotels/delete/${hotelId}`);

      if (response.status === 200) {
        const successMsg = "Hotel deleted successfully!";
        console.log(successMsg);
        toast.success(successMsg);
        setShowConfirm(false);
        setSeLectedVendorHotelsId(null);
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

  const handleDelete = (hotelId) => {
    console.log("Delete initiated for Hotel:", hotelId);
    setShowConfirm(true);
    setSeLectedVendorHotelsId(hotelId);
  };

  // console.log(updateFormData);

  if (userRole === "admin") {
    return (
      <>
        {loading ? (
          <Loading />
        ) : error ? (
          <>
            <Loading />
            <p className="text-center text-red-500 font-medium flex justify-center">
              Error fetching tour vendorHotels: {error}
            </p>
          </>
        ) : (
          <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
            
            <div className="lg:pt-2 pt-20">
              <Header category="Dashboard" title="Hotels" />
              <div className="flex items-center gap-2">
                <div className="bg-orange-100 p-2 rounded-full">
                  <Hotel size={16} className="text-orange-600" />
                </div>
                <div>
                  <span className="text-l text-gray-500 flex gap-2 ">Total Hotels: <p className="font-semibold text-black"> {vendorHotels.length}</p></span>
                </div>
              </div>
              <button
                className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
                onClick={() => setShowAddHotel(true)}
              >
                <Plus className="mr-2" size={18} />
                Add Hotel
              </button>
              
            </div>
            

            <AddHotels
              showAddHotel={showAddHotel}
              setShowAddHotel={setShowAddHotel}
              setReloadTrigger={setReloadTrigger}
            />
            

            <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
              <table className="min-w-full table-auto border-collapse">
                <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
                  <tr>
                    <th className="px-6 py-3 border-b text-center">Hotels</th>
                    <th className="px-6 py-3 border-b text-center">Name</th>
                    <th className="px-6 py-3 border-b text-center">
                      Description
                    </th>
                    <th className="px-6 py-3 border-b text-center">Locaion</th>
                    <th className="px-6 py-3 border-b text-center">Contact</th>
                    <th className="px-6 py-3 border-b text-center">Image</th>
                    <th className="px-6 py-3 border-b text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {vendorHotels.map((venHotel, index) => (
                    <tr
                      key={venHotel.hotelId}
                      className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                    >
                      <td className="px-6 py-3 border-b text-center">
                        {index + 1}
                      </td>
                      <td className="px-6 py-3 border-b text-center">
                        {venHotel.hotelName}
                      </td>
                      <td className="px-6 py-3 border-b text-center">
                        {venHotel.hotelDescription.slice(0, 80) + "..."}
                      </td>
                      <td className="px-6 py-3 border-b text-center">
                        {venHotel.hotelDestination}
                      </td>
                      <td className="px-6 py-3 border-b text-center">
                        {venHotel.hotelContact}
                      </td>
                      <td className="px-6 py-3 border-b text-center">
                        <img
                          src={`http://localhost:8086${venHotel.hotelImageUrl}`}
                          alt={venHotel.hotelImageUrl}
                          className="w-12 h-12 object-cover rounded-md mx-auto transition-all duration-300 transform hover:scale-110"
                        />
                      </td>
                      {/* Action Buttons */}
                      <td className="px-6 py-3 border-b text-center">
                        <div className="flex justify-center gap-4">
                          {/* Edit Button */}
                          <button
                            onClick={() => {
                              setUpdatePackageId(venHotel.hotelId);
                              setUpdateFormData({
                                hotel_name: venHotel.hotelName,
                                hotel_description: venHotel.hotelDescription,
                                hotel_price: venHotel.hotelPrice,
                                hotel_image_url: venHotel.hotelImageUrl,
                                hotel_destination: venHotel.hotelDestination,
                                hotel_contact: venHotel.hotelContact,
                                vendor_id: "1",
                              });
                              setShowEditHotel(true);
                            }}
                            className="text-blue-500 hover:text-blue-700 transition"
                          >
                            <Pencil size={18} />
                          </button>

                          <EditHotels
                            showEditHotel={showEditHotel}
                            setShowEditHotel={setShowEditHotel}
                            formData={updateFormData}
                            hotelId={updateVendorHotelId}
                            setFormData={setUpdateFormData}
                            setReloadTrigger={setReloadTrigger}
                          />

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(venHotel.hotelId)}
                            className="text-red-500 hover:text-red-700 transition"
                          >
                            <Trash2 size={18} />
                          </button>

                          {showConfirm && (
                            <Confirm
                              confirmId={seLectedVendorHotelsId}
                              message="Are you sure you want to delete this Hotel?"
                              onConfirm={() =>
                                confirmDelete(seLectedVendorHotelsId)
                              }
                              onCancel={() => setShowConfirm(false)}
                            />
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </>
    );
  }
  return (
    <>
      <AllVendorHotelsDisplay reloadTrigger={reloadTrigger} />
    </>
  );
};

export default VendorHotels;
