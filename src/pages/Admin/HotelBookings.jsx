import React, { useState, useEffect } from "react";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import HotelBookingDetails from "../../components/Admin/HotelBookingDetails";
import api from "../../api/api";

const HotelBookings = () => {
  const [reloadTrigger, setReloadTrigger] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updateFormData, setUpdateFormData] = useState({
    reservationStatus: "",
    reservationRemarks: "",
  });

  // Safely get user data from localStorage
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const userRole = user?.role;
  const vendorId = user?.vendorId;

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");
        
        let endpoint;
        if (userRole === 'super-admin') {
          endpoint = "/api/super/admin/all-hotel-bookings";
        } else if (userRole === 'admin' && vendorId) {
          endpoint = `/api/admin/vendor-bookings/${vendorId}`;
        } else {
          throw new Error("Unauthorized access or missing vendor ID");
        }

        const response = await api.get(endpoint);
        setBookings(response.data);
      } catch (error) {
        console.error("Fetch error:", error);
        setError(error.message || "Error fetching bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [reloadTrigger, userRole, vendorId]);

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

    const currentStatus = statusMap[status?.toLowerCase()] || 
                         { text: "Unknown", class: "bg-gray-100 text-gray-800" };

    return (
      <span className={`px-3 uppercase py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${currentStatus.class}`}>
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
      <div className="lg:pt-2 pt-20">
        <Header category="Dashboard" title="Hotel Bookings" />
      </div>

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative">
        {bookings.length === 0 ? (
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
                <th className="px-6 py-3 border-b text-center">Departure Date</th>
                <th className="px-6 py-3 border-b text-center">Status</th>
                {userRole === 'admin' && (
                  <th className="px-6 py-3 border-b text-center">Details</th>
                )}
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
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
                  {userRole === 'admin' && (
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