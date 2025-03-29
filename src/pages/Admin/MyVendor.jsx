import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import AddVendor from "../../components/Admin/AddVendor";
import { Plus } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import EditVendor from "../../components/Admin/EditVendor";
import Confirm from "../../components/Confirm";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const MyVendor = () => {
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [updateVendorId, setUpdateVendorId] = useState(null);
  const [showEditVendor, setShowEditVendor] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [vendor, setVendor] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updateFormData, setUpdateFormData] = useState({
    vendorName: "",
    vendorEmail: "",
    vendorType: "",
    vendorActive: "",
  });

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8086/api/super-admin/all-my-vendors",
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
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

  if (loading) return <Loading />;
  if (error) {
    return (
      <>
        <Loading />
        <p className="text-center text-red-500 font-medium flex  justify-center ">
          Error fetching tour vendor: {error}
        </p>
      </>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className=" lg:pt-2 pt-20">
        <Header category="Dashboard" title="Vendor" />

        <button
          className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
          onClick={() => setShowAddVendor(true)}
        >
          <Plus className="mr-2" size={18} />
          Add Vendor
        </button>
      </div>

      <AddVendor
        showAddVendor={showAddVendor}
        setShowAddVendor={setShowAddVendor}
        setReloadTrigger={setReloadTrigger}
      />

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
        <table className="min-w-full table-auto border-collapse">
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
                className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="px-6 py-3 border-b text-center">{index + 1}</td>
                <td className="px-6 py-3 border-b text-center capitalize">
                  {ven.vendorName}
                </td>
                <td className="px-6 py-3 border-b text-center">
                  {ven.vendorEmail}
                </td>
                <td className="px-6 py-3 border-b text-center capitalize">
                  {ven.vendorType}
                </td>
                <td className="px-6 py-3 border-b text-center">
                  <div className="flex items-center justify-center gap-2">
                    {ven.active ? (
                      <FaCheckCircle className="text-green-500" size={18} />
                    ) : (
                      <FaTimesCircle className="text-red-500" size={18} />
                    )}
                    <span>{ven.active ? "Active" : "Inactive"}</span>
                  </div>
                </td>
                <td className="px-6 py-3 border-b text-center">
                  <div className="flex justify-center gap-4">
                    <button
                      onClick={() => {
                        setUpdateVendorId(ven.vendorId);
                        setUpdateFormData({
                          vendorName: ven.vendorName,
                          vendorEmail: ven.vendorEmail,
                          vendorType: ven.vendorType,
                          vendorActive: ven.active,
                        });
                        setShowEditVendor(true);
                      }}
                      className="text-blue-500 hover:text-blue-700 transition"
                    >
                      <Pencil size={18} />
                    </button>

                    <EditVendor
                      showEditVendor={showEditVendor}
                      setShowEditVendor={setShowEditVendor}
                      formData={updateFormData}
                      vendorId={updateVendorId}
                      setFormData={setUpdateFormData}
                      setReloadTrigger={setReloadTrigger}
                    />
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

export default MyVendor;
