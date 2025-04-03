import React, { useState, useEffect } from "react";
import { Header, Loading } from "../../components/Admin";
import AddVendor from "../../components/Admin/AddVendor";
import { Plus, Pencil } from "lucide-react";
import EditVendor from "../../components/Admin/EditVendor";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import api from "../../api/api";

const MyVendor = () => {
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [updateVendorId, setUpdateVendorId] = useState(null);
  const [showEditVendor, setShowEditVendor] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [vendor, setVendor] = useState([]);
  const [activeVendors, setActiveVendors] = useState([]);
  const [inactiveVendors, setInactiveVendors] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [updateFormData, setUpdateFormData] = useState({
    vendorName: "",
    vendorEmail: "",
    address:"",
    contact:"",
    vendorType: "",
    vendorActive: "",
  });

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const response = await api.get("/api/super-admin/all-my-vendors", {
          headers: {
            "Content-Type": "application/json",
          },
        });
        console.log(response);
        // Filter out super_admin vendors
        const filteredVendors = response.data.filter(
          (v) => v.vendorType !== "super_admin"
        );
        setVendor(filteredVendors);

        setActiveVendors(filteredVendors.filter((v) => v.active));
        setInactiveVendors(filteredVendors.filter((v) => !v.active));

        console.log(response);
      } catch (error) {
        setError("Error fetching tour vendors");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendor();
  }, [reloadTrigger]);

  // Function to determine which vendors to display based on active tab
  const getDisplayedVendors = () => {
    switch (activeTab) {
      case "active":
        return activeVendors;
      case "inactive":
        return inactiveVendors;
      case "all":
      default:
        return vendor;
    }
  };

  if (loading) return <Loading />;
  if (error) {
    return (
      <>
        <Loading />
        <p className="text-center text-red-500 font-medium flex justify-center">
          Error fetching tour vendor: {error}
        </p>
      </>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:px-10 md:py-2 bg-white rounded-3xl shadow-lg h-[550px] relative ">
      <div className="lg:pt-2 pt-20 sticky top-0">
        <Header category="Dashboard" title="Vendor" />

        {/* Status filter cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 ">
          <div
            className={`p-4 rounded-lg shadow-md cursor-pointer transition-all ${
              activeTab === "all" ? "bg-gray-200" : "bg-white hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("all")}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Total Vendors</p>
                <p className="text-2xl font-bold">{vendor.length}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <FaCheckCircle className="text-blue-500" size={24} />
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg shadow-md cursor-pointer transition-all ${
              activeTab === "active"
                ? "bg-gray-200"
                : "bg-white hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("active")}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Active Vendors</p>
                <p className="text-2xl font-bold">{activeVendors.length}</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <FaCheckCircle className="text-green-500" size={24} />
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg shadow-md cursor-pointer transition-all ${
              activeTab === "inactive"
                ? "bg-gray-200"
                : "bg-white hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("inactive")}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500">Inactive Vendors</p>
                <p className="text-2xl font-bold">{inactiveVendors.length}</p>
              </div>
              <div className="p-3 rounded-full bg-red-100">
                <FaTimesCircle className="text-red-500" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {activeTab === "all"
              ? "All Vendors"
              : activeTab === "active"
              ? "Active Vendors"
              : "Inactive Vendors"}
          </h2>
          <button
            className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
            onClick={() => setShowAddVendor(true)}
          >
            <Plus className="mr-2" size={18} />
            Add Vendor
          </button>
        </div>
      </div>

      <AddVendor
        showAddVendor={showAddVendor}
        setShowAddVendor={setShowAddVendor}
        setReloadTrigger={setReloadTrigger}
      />

      <div className="overflow-x-auto custom-scrollbar  relative custom-scrollbar  h-[245px] overflow-y-auto">
        <table className="min-w-full table-auto border-collapse max-h-[400px] overflow-y-auto ">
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
            {getDisplayedVendors().map((ven, index) => (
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
                          address: ven.address,
                          contact: ven.contact,
                          vendorType: ven.vendorType,
                          vendorActive: ven.active,
                        });
                        setShowEditVendor(true);
                      }}
                      className="text-blue-500 hover:text-blue-700 transition"
                    >
                      <Pencil size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditVendor
        showEditVendor={showEditVendor}
        setShowEditVendor={setShowEditVendor}
        formData={updateFormData}
        vendorId={updateVendorId}
        setFormData={setUpdateFormData}
        setReloadTrigger={setReloadTrigger}
      />
    </div>
  );
};

export default MyVendor;
