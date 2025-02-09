import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  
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
  }, []);
  
  // Calculate the index of the first and last package to display based on the current page
  const indexOfLastPackage = currentPage * packagesPerPage;
  const indexOfFirstPackage = indexOfLastPackage - packagesPerPage;
  const currentPackages = packages.slice(indexOfFirstPackage, indexOfLastPackage);

  // Pagination handler functions
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Get total pages
  const totalPages = Math.ceil(packages.length / packagesPerPage);

  if (loading) return <Loading />;
  if (error) return <Loading /> ;

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <Header category="Dashboard" title="Packages" />
      
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white">
            <tr>
              <th className="px-6 py-3 border-b text-center">Package ID</th>
              <th className="px-6 py-3 border-b text-center">Title</th>
              <th className="px-6 py-3 border-b text-center">Description</th>
              <th className="px-6 py-3 border-b text-center">Price</th>
              <th className="px-6 py-3 border-b text-center">Duration (Days)</th>
              <th className="px-6 py-3 border-b text-center">Destination</th>
              <th className="px-6 py-3 border-b text-center">Start Date</th>
              <th className="px-6 py-3 border-b text-center">End Date</th>
              <th className="px-6 py-3 border-b text-center">Image</th>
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
                <td className="px-6 py-3 border-b text-center text-sm sm:text-base">{pkg.packageDescription}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.packagePrice}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.packageDuration}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.destination}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.startDate.slice(0,10)}</td>
                <td className="px-6 py-3 border-b text-center">{pkg.endDate.slice(0,10)}</td>
                <td className="px-6 py-3 border-b text-center">
                  <img
                    src={`http://localhost:8086${pkg.packageImageUrl}`}
                    alt={pkg.packageImageUrl}
                    className="w-12 h-12 object-cover rounded-md mx-auto transition-all duration-300 transform hover:scale-110"
                  />
                  {/* <p>http://localhost:8086/{pkg.packageImageUrl}</p> */}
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
