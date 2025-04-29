import React, { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import BookingDetails from "../../components/Admin/BookingDetails";
import api from "../../api/api";
const Bookings = () => {
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updateFormData, setUpdateFormData] = useState({
    programStatus: "",
    programRemarks: "",
  });
  const [filters, setFilters] = useState({
    arrivalDate: "",
    programStatus: "all"
  });

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await api.get(
          "/api/super-admin/program-booking"
        );
        console.log(response.data);
        setBookings(response.data);
        setFilteredBookings(response.data);
      } catch (error) {
        setError("Error fetching bookings");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [reloadTrigger]);

  // Apply filters whenever filters or bookings change
  useEffect(() => {
    let results = [...bookings];
    
    // Filter by arrival date
    if (filters.arrivalDate) {
      results = results.filter(booking => booking.arrivalDate === filters.arrivalDate);
    }
    
    // Filter by program status
    if (filters.programStatus !== "all") {
      const statusValue = filters.programStatus === "completed";
      results = results.filter(booking => booking.programStatus === statusValue);
    }
    
    setFilteredBookings(results);
  }, [filters, bookings]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      arrivalDate: "",
      programStatus: "all"
    });
  };

  if (loading) return <Loading />;
  if (error) {
    return (
      <>
        <Loading />
        <p className="text-center text-red-500 font-medium flex justify-center">
          Error fetching Bookings: {error}
        </p>
      </>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className="lg:pt-2 pt-20">
        <Header category="Dashboard" title="Bookings" />
      </div>

      {/* Filter Section */}
      <div className="flex flex-col md:flex-row md:justify-end mb-6 gap-4">
        <div className="flex items-center gap-2">
          <label htmlFor="arrivalDate" className="text-gray-700 font-medium w-full">Arrival Date:</label>
          <input
            type="date"
            id="arrivalDate"
            name="arrivalDate"
            value={filters.arrivalDate}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <label htmlFor="programStatus" className="text-gray-700 font-medium">Status:</label>
          <select
            id="programStatus"
            name="programStatus"
            value={filters.programStatus}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        
        <button
          onClick={clearFilters}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
        >
          Clear Filters
        </button>
      </div>

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
            <tr>
              <th className="px-6 py-3 border-b text-center">#</th>
              <th className="px-6 py-3 border-b text-center">Booking Name</th>
              <th className="px-6 py-3 border-b text-center">Program Name</th>
              <th className="px-6 py-3 border-b text-center">Arrival Date</th>
              <th className="px-6 py-3 border-b text-center">Payment Status</th>
              <th className="px-6 py-3 border-b text-center">Activity Status</th>
              <th className="px-6 py-3 border-b text-center">Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking, index) => (
              <tr
                key={booking.bookingId}
                className={`hover:bg-gray-100 transition-all duration-300 ease-in-out ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  {index + 1}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center font-medium text-gray-900">
                  {booking.firstName} {booking.lastName}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  {booking.packageName}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  {booking.arrivalDate}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  <span
                    className={`px-3 uppercase py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${
                      booking.programStatus
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {booking.programStatus ? "Completed" : "Pending"}
                  </span>
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  <button
                    onClick={() => {
                      setSelectedBooking(booking);
                      setUpdateFormData({
                        programStatus: booking.programStatus,
                        programRemarks: booking.programRemarks,
                      });
                    }}
                    className="text-blue-600 hover:text-blue-800 transition-colors px-8"
                    title="View Details"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredBookings.length === 0 && (
        <div className="text-center py-4 text-gray-500">
          No bookings found matching the selected filters.
        </div>
      )}

      {selectedBooking && (
        <BookingDetails
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          updateFormData={updateFormData}
          setUpdateFormData={setUpdateFormData}
          setReloadTrigger={setReloadTrigger}
        />
      )}
    </div>
  );
};
export default Bookings;
