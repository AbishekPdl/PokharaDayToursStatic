import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import AddPackage from "../../components/Admin/AddPackage";
import { Plus } from "lucide-react";
import { Pencil, Trash2 } from "lucide-react";
import EditPackage from "../../components/Admin/EditPackage";
import Confirm from "../../components/Confirm";
import { toast } from "react-toastify";

 
const Packages = () => {
  const [showAddPackage, setShowAddPackage] = useState(false);
  const [updatePackageId,  setUpdatePackageId] = useState(null);
  const [showEditPackage, setShowEditPackage] = useState(false);
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [seLectedPackageId, setSelectedPackageId]=useState(null);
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
  
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const packagesPerPage = 6; // Number of packages to display per page

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await axios.get("http://localhost:8086/api/v1/add-package");
        setPackages(response.data);
      } catch (error) {
        setError("Error fetching tour packages");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [reloadTrigger]);


const confirmDelete = async (packageId) => {
  // console.log('confirmDelete called with packageId:', packageId);
  // console.log('selectedPackageId state:',
  //   seLectedPackageId);
  if (packageId) { 
    try {
      // console.log("Attempting to delete:",packageId);
      const response = await axios.delete(`http://localhost:8086/api/v1/add-package/delete/${packageId}`);
      // console.log('delete response:', response);

      if (response.status === 200) {
        // console.log('Delete successful');
        toast.success("Package Deleted successfully!");
        setShowConfirm(false);
        setSelectedPackageId(null);
        setReloadTrigger(prev => !prev);
        
      }
    } catch (error) {
      console.error('Delete failed:', error);
      console.error('Error details:', error.response?.data);
      setError("Failed to delete package. Please try again.");
    }
  } else {
    console.error("Package ID is missing.");
    setError("Invalid package. Cannot delete.");
  }
};

const handleDelete = (packageId) => {
  console.log('Delete initiated for package:', packageId);
  setShowConfirm(true);
  setSelectedPackageId(packageId);
};
  
  // Calculate the index of the first and last package to display based on the current page
  const indexOfLastPackage = currentPage * packagesPerPage;
  const indexOfFirstPackage = indexOfLastPackage - packagesPerPage;
  const currentPackages = packages.slice(indexOfFirstPackage, indexOfLastPackage);

  // Pagination handler functions
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Get total pages
  const totalPages = Math.ceil(packages.length / packagesPerPage);



  if (loading) return <Loading />;
  if (error) {
    return(
      <>
      <Loading />
      <p className="text-center text-red-500 font-medium flex  justify-center ">Error fetching tour packages: {error}</p>
      </>
    )
  };

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className=" lg:pt-2 pt-20">
      <Header category="Dashboard" title="Packages" />
      <button className="px-4 py-2 flex items-center mx-1 mb-1 ml-auto bg-cyan-500 text-white rounded-md disabled:opacity-50 transition-all duration-300 hover:bg-cyan-700"
        onClick={() => setShowAddPackage(true)}>
          <Plus className="mr-2" size={18} /> 
          Add Package</button>
      </div>
    
        <AddPackage showAddPackage={showAddPackage} setShowAddPackage={setShowAddPackage} setReloadTrigger={setReloadTrigger}/>


      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white">
            <tr>
              <th className="px-6 py-3 border-b text-center">Package ID</th>
              <th className="px-6 py-3 border-b text-center">Title</th>
              <th className="px-6 py-3 border-b text-center">Title Description</th>
              <th className="px-6 py-3 border-b text-center">Price</th>
              <th className="px-6 py-3 border-b text-center">Duration (Days)</th>
              <th className="px-6 py-3 border-b text-center">Destination</th>
              <th className="px-6 py-3 border-b text-center">Image</th>
              <th className="px-6 py-3 border-b text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentPackages.map((pkg, index) => (
              <tr 
                key={pkg.packageId} 
                className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
              >
                <td className="px-6 py-3 border-b text-center">{pkg.packageId}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.packageTitle}</td>
                <td className="px-6 py-3 border-b text-center text-sm sm:text-base">{pkg.packageTitleDescription}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.packagePrice}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.packageDuration}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.destination}</td>
                <td className="px-6 py-3 border-b text-center">
                  <img
                    src={`http://localhost:8086${pkg.packageImageUrl}`}
                    alt={pkg.packageImageUrl}
                    className="w-12 h-12 object-cover rounded-md mx-auto transition-all duration-300 transform hover:scale-110"
                  />
                </td>
                    {/* Action Buttons */}
                  <td className="px-6 py-3 border-b text-center">
                    <div className="flex justify-center gap-4">
                      {/* Edit Button */}
                      <button 
                        onClick={() => {
                          setUpdatePackageId(pkg.packageId)
                          setUpdateFormData({
                            package_title: pkg.packageTitle,
                            package_description: pkg.packageTitleDescription,
                            package_price: pkg.packagePrice,
                            package_duration: pkg.packageDuration,
                            destination: pkg.destination,
                            package_itinerary: pkg.itinerary,
                            package_titleDescription: pkg.packageTitleDescription,
                            tour_image_url: pkg.packageImageUrl,
                          });
                          setShowEditPackage(true)}} 
                        className="text-blue-500 hover:text-blue-700 transition"
                      >
                        <Pencil size={18} />
                      </button>

                      <EditPackage showEditPackage={showEditPackage} setShowEditPackage={setShowEditPackage} formData={updateFormData} packageId={updatePackageId} setFormData={setUpdateFormData} setReloadTrigger={setReloadTrigger}/>
                      
                      {/* Delete Button */}
                      <button 
                        onClick={() => handleDelete(pkg.packageId)} 
                        className="text-red-500 hover:text-red-700 transition"
                      >
                        <Trash2 size={18} /> 
                      </button>
                      {showConfirm && (
                        <Confirm
                          confirmId={seLectedPackageId}
                          message="Are you sure you want to delete this package?"
                          onConfirm={() => confirmDelete(seLectedPackageId)}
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

      {/* Pagination Controls */}
      <div className="flex justify-center mt-4">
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
      </div>
    </div>
  );
};

export default Packages;
