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

 
const Bookings = () => {
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const bookingPerPage = 6; 

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await axios.get("http://localhost:8086/api/v1/bookings");
        setBookings(response.data);
      } catch (error) {
        setError("Error fetching bookings");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [reloadTrigger]);


  // Calculate the index of the first and last package to display based on the current page
  const indexOfLastBookings = currentPage * bookingPerPage;
  const indexOfFirstBookings = indexOfLastBookings - bookingPerPage;
  const currentPackages = bookings.slice(indexOfFirstBookings, indexOfLastBookings);

  // Pagination handler functions
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Get total pages
  const totalPages = Math.ceil(bookings.length / bookingPerPage);


  if (loading) return <Loading />;
  if (error) {
    return(
      <>
      <Loading />
      <p className="text-center text-red-500 font-medium flex  justify-center ">Error fetching Bookings: {error}</p>
      </>
    )
  };

  return (
    <div className=" m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className=" lg:pt-2 pt-20">
      <Header category="Dashboard" title="Bookings" />
      </div>

      <div className="overflow-x-auto custom-scrollbar w-full">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white">
            <tr>
            <th className="px-6 py-3 border-b text-center">#</th>
              <th className="px-6 py-3 border-b text-center">Booking Name</th>
              <th className="px-6 py-3 border-b text-center">Package Name</th>
              <th className="px-6 py-3 border-b text-center">Email</th>
              <th className="px-6 py-3 border-b text-center">Arrival Date</th>
              <th className="px-6 py-3 border-b text-center">No.of Guest</th>
              <th className="px-6 py-3 border-b text-center">Pickup</th>
              <th className="px-6 py-3 border-b text-center">Special Requests</th>
              <th className="px-6 py-3 border-b text-center">Total Amount</th>
              <th className="px-6 py-3 border-b text-center">Transaction Code</th>
              <th className="px-6 py-3 border-b text-center">Payment Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr 
                key={booking.bookingId} 
                className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
              >
                <td className="px-6 py-4 border-b border-gray-200 text-left">{index+1}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left font-medium text-gray-900">{booking.firstName} {booking.lastName}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left">{booking.packageName}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left">{booking.email}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left">{booking.arrivalDate}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left">{booking.guests}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left">{booking.pickup}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left">{booking.specialRequests}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-left font-medium">{booking.total_amount}</td>
                <td className="px-6 py-3 text-center border-b border-gray-200 font-mono text-sm">{booking.transaction_code}</td>
                <td className="px-6 py-4 border-b border-gray-200">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 `}>
                    {booking.status}
                  </span>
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

export default Bookings;
