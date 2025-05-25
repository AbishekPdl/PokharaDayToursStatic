import React, { useState, useEffect } from "react";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import HotelBookingDetails from "../../components/Admin/HotelBookingDetails";
import api from "../../api/api";

const HotelBookings = () => {
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updateFormData, setUpdateFormData] = useState({
    reservationStatus: "",
    reservationRemarks: "",
  });

  // Filter states
  const [statusFilter, setStatusFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userRole = user?.role;
  const vendorId = user?.vendorId;

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");

        let endpoint;
        if (userRole === "super-admin") {
          endpoint = "/api/super/admin/all-hotel-bookings";
        } else if (userRole === "admin" && vendorId) {
          endpoint = `/api/admin/vendor-bookings/${vendorId}`;
        } else {
          throw new Error("Unauthorized access or missing vendor ID");
        }

        const response = await api.get(endpoint);
        setBookings(response.data);
        setFilteredBookings(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
        setError(error.message || "Error fetching bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [reloadTrigger, userRole, vendorId]);

  // Apply filters whenever filter criteria change
  useEffect(() => {
    applyFilters();
  }, [statusFilter, startDate, endDate, bookings]);

  const applyFilters = () => {
    let filtered = [...bookings];

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter(
        booking => booking.reservationStatus.toLowerCase() === statusFilter
      );
    }

    // Filter by date range
    if (startDate) {
      filtered = filtered.filter(
        booking => new Date(booking.arrivalDate) >= new Date(startDate)
      );
    }

    if (endDate) {
      filtered = filtered.filter(
        booking => new Date(booking.departureDate) <= new Date(endDate)
      );
    }

    setFilteredBookings(filtered);
  };

  const resetFilters = () => {
    setStatusFilter("all");
    setStartDate("");
    setEndDate("");
  };

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
    setUpdateFormData({
      reservationStatus: booking.reservationStatus,
      reservationRemarks: booking.reservationRemarks,
    });
  };

  const renderStatusBadge = (status) => {
    const statusMap = {
      confirmed: { text: "Confirmed", class: "bg-green-100 text-green-800" },
      pending: { text: "Pending", class: "bg-yellow-100 text-yellow-800" },
      cancelled: { text: "Cancelled", class: "bg-red-100 text-red-800" },
    };

    const currentStatus = statusMap[status?.toLowerCase()] || {
      text: "Unknown",
      class: "bg-gray-100 text-gray-800",
    };

    return (
      <span
        className={`px-3 uppercase py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${currentStatus.class}`}
      >
        {currentStatus.text}
      </span>
    );
  };

  if (loading) return <Loading />;
  if (error) {
    return (
      <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
        <div className="lg:pt-2 pt-20">
          <Header category="Dashboard" title="Hotel Bookings" />
        </div>
        <p className="text-center text-red-500 font-medium py-10">
          Error: {error}
        </p>
      </div>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg">
      <div className="lg:pt-2 pt-20 flex justify-between items-center">
        <Header category="Dashboard" title="Hotel Bookings" />
        
        <div className="relative">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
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
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-orange-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="pending">Pending</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Arrival From
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:border-orange-500"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Departure To
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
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

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative">
        {filteredBookings.length === 0 ? (
          <p className="text-center py-10 text-gray-500">No bookings found</p>
        ) : (
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
              <tr>
                <th className="px-6 py-3 border-b text-center">#</th>
                <th className="px-6 py-3 border-b text-center">Booking Name</th>
                <th className="px-6 py-3 border-b text-center">Hotel Name</th>
                <th className="px-6 py-3 border-b text-center">Room Type</th>
                <th className="px-6 py-3 border-b text-center">Arrival Date</th>
                <th className="px-6 py-3 border-b text-center">
                  Departure Date
                </th>
                <th className="px-6 py-3 border-b text-center">Status</th>
                {userRole === "admin" && (
                  <th className="px-6 py-3 border-b text-center">Details</th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking, index) => (
                <tr
                  key={booking.bookingId || index}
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
                    {booking.hotelName}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-200 text-center">
                    {booking.roomTypeName}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-200 text-center">
                    {new Date(booking.arrivalDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-200 text-center">
                    {new Date(booking.departureDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 border-b border-gray-200 text-center">
                    {renderStatusBadge(booking.reservationStatus)}
                  </td>
                  {userRole === "admin" && (
                    <td className="px-6 py-4 border-b border-gray-200 text-center">
                      <button
                        onClick={() => handleBookingClick(booking)}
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
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedBooking && (
        <HotelBookingDetails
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

export default HotelBookings;