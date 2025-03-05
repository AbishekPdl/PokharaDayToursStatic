import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import AddVendor from "../../components/Admin/AddVendor";
import { Plus } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
// import EditVendor from "../../components/Admin/EditVendor";
import Confirm from "../../components/Confirm";

 
const MyVendor = () => {
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [updateVendorId,  setUpdateVendorId] = useState(null);
  const [showEditVendor, setShowEditVendor] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [vendor, setVendor] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [seLectedVendorId, setSelectedVendorId]=useState(null);
    const [updateFormData, setUpdateFormData] = useState({
    package_title: '',
    package_description: '',
    package_price: '',
    package_duration: '',
    destination: '',
    tour_image_url: '',
    package_itinerary: '',
    package_titleDescription: '',
  });


  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const response = await axios.get("http://localhost:8086/api/v1/vendors");
        setVendor(response.data);
      } catch (error) {
        setError("Error fetching tour vendors");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [reloadTrigger]);

  console.log(vendor);

  if (loading) return <Loading />;
  if (error) {
    return(
      <>
      <Loading />
      <p className="text-center text-red-500 font-medium flex  justify-center ">Error fetching tour vendor: {error}</p>
      </>
    )
  };
  console.log(updateFormData)

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className=" lg:pt-2 pt-20">
      <Header category="Dashboard" title="Vendor" />
      
      <button className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
        onClick={() => setShowAddVendor(true)}>
          <Plus className="mr-2" size={18} /> 
          Add Vendor</button>
      </div>
    
        <AddVendor showAddVendor={showAddVendor} setShowAddVendor={setShowAddVendor} setReloadTrigger={setReloadTrigger}/>

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar ">
        <table className="min-w-full table-auto border-collapse ">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
            <tr>
              <th className="px-6 py-3 border-b text-center">Vendor</th>
              <th className="px-6 py-3 border-b text-center">Name</th>
              <th className="px-6 py-3 border-b text-center">Email</th>
              <th className="px-6 py-3 border-b text-center">Type</th>
             <th className="px-6 py-3 border-b text-center">Status</th>
             <th className="px-6 py-3 border-b text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {vendor.map((ven, index) => (
              <tr 
                key={ven.vendorId} 
                className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
              >
                <td className="px-6 py-3 border-b text-center">{index+1}</td>
                <td className="px-6 py-3 border-b text-center">{ven.vendorName}</td>
                <td className="px-6 py-3 border-b text-center">{ven.vendorEmail}</td>
                <td className="px-6 py-3 border-b text-center">{ven.vendorType}</td>
                <td className="px-6 py-3 border-b text-center">{ven.active ?"Enabled" :"Disabled" }</td>
                    {/* Action Buttons */}
                  <td className="px-6 py-3 border-b text-center">
                    <div className="flex justify-center gap-4">
                      {/* Edit Button */}
                      <button 
                        onClick={() => {
                          setUpdateVendorId(ven.vendorId)
                          setUpdateFormData({
                            package_title: ven.packageTitle,
                            package_description: ven.packageDescription,
                            package_price: ven.packagePrice,
                            package_duration: ven.packageDuration,
                            destination: ven.destination,
                            package_itinerary: ven.itinerary,
                            package_titleDescription: ven.packageTitleDescription,
                            tour_image_url: ven.packageImageUrl,
                          });
                          setShowEditVendor(true)}} 
                        className="text-blue-500 hover:text-blue-700 transition"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* <EditVendor showEditVendor={showEditVendor} setShowEditVendor={setShowEditVendor} formData={updateFormData} packageId={updateVendorId} setFormData={setUpdateFormData} setReloadTrigger={setReloadTrigger}/> */}
                      
                    </div>
                  </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {/* <div className="flex justify-center mt-4">
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 mx-1 bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
        >
          Previous
        </button>
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => paginate(index + 1)}
            className={`px-4 py-2 mx-1 ${currentPage === index + 1 ? "bg-orange-400 text-white" : "bg-gray-200 text-gray-700"} rounded-md transition-all duration-300 hover:bg-orange-500`}
          >
            {index + 1}
          </button>
        ))}
        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 mx-1 bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
        >
          Next
        </button>
      </div> */}

    </div>
  );
};

export default MyVendor;
