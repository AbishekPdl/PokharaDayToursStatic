import React, { useState, useEffect } from "react";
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

  // Filter states
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    arrivalDate: "",
    programStatus: "all",
  });

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await api.get("/api/super-admin/program-booking");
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
      results = results.filter(
        (booking) => booking.arrivalDate === filters.arrivalDate
      );
    }

    // Filter by program status
    if (filters.programStatus !== "all") {
      const statusValue = filters.programStatus === "completed";
      results = results.filter(
        (booking) => booking.programStatus === statusValue
      );
    }

    setFilteredBookings(results);
  }, [filters, bookings]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      arrivalDate: "",
      programStatus: "all",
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
      <div className="lg:pt-2 pt-20 flex justify-between items-center">
        <Header category="Dashboard" title="Bookings" />

        <div className="relative">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg flex items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Filter
          </button>

          {isFilterOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg z-50 p-4 border border-gray-200">
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Status
                </label>
                <select
                  name="programStatus"
                  value={filters.programStatus}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-orange-500"
                >
                  <option value="all">All</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Arrival Date
                </label>
                <input
                  type="date"
                  name="arrivalDate"
                  value={filters.arrivalDate}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-lg"
                >
                  Close
                </button>
                <button
                  onClick={resetFilters}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg"
                >
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {filteredBookings.length > 0 && (
        <div className="my-4 flex justify-end text-sm text-gray-600">
          <span>{filteredBookings.length} bookings found</span>
        </div>
      )}

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
            <tr>
              <th className="px-6 py-3 border-b text-center">#</th>
              <th className="px-6 py-3 border-b text-center">Booking Name</th>
              <th className="px-6 py-3 border-b text-center">Program Name</th>
              <th className="px-6 py-3 border-b text-center">Arrival Date</th>
              <th className="px-6 py-3 border-b text-center">Payment Status</th>
              <th className="px-6 py-3 border-b text-center">
                Activity Status
              </th>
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
