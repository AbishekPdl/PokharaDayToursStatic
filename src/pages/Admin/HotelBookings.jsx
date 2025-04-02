import React, { useState, useEffect } from "react";
import axios from "axios";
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

  const user =JSON.parse(localStorage.getItem('user'));
  const userRole= user.role
  console.log(userRole);
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await api.get(
          "/api/super/admin/all-hotel-bookings"
        );
        setBookings(response.data);
        console.log(response);
      } catch (error) {
        setError("Error fetching bookings");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [reloadTrigger]);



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
        <Header category="Dashboard" title=" Hotel Bookings" />
      </div>

      <div className="overflow-x-auto custom-scrollbar h-[350px] overflow-y-auto relative custom-scrollbar">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
            <tr>
              <th className="px-6 py-3 border-b text-center">#</th>
              <th className="px-6 py-3 border-b text-center">Booking Name</th>
              <th className="px-6 py-3 border-b text-center">Hotel Name</th>
              <th className="px-6 py-3 border-b text-center">Room Type</th>
              <th className="px-6 py-3 border-b text-center">Arrival Date</th>
              <th className="px-6 py-3 border-b text-center">Departure Date</th>
              <th className="px-6 py-3 border-b text-center">
                Reservation Status
              </th>
              {userRole=== 'admin' &&
              <th className="px-6 py-3 border-b text-center">Details</th>}
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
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
                  {booking.hotelName}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  {booking.roomTypeName}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  {booking.arrivalDate}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  {booking.departureDate}
                </td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  <span
                    className={`px-3 uppercase py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${
                      booking.reservationStatus === "confirmed"
                        ? "bg-green-100 text-green-800"
                        : booking.reservationStatus === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-yellow-50 text-red-800"
                    }`}
                  >
                    {booking.reservationStatus === "confirmed"
                      ? "Comfirmed"
                      : booking.reservationStatus === "pending"
                      ? "Pending"
                      : "Cancelled"}
                  </span>
                </td>
                {userRole === 'admin' &&
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  <button
                    onClick={() => {
                      setSelectedBooking(booking);
                      setUpdateFormData({
                        reservationStatus: booking.reservationStatus,
                        reservationRemarks: booking.reservationRemarks,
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
                </td>}
                
              </tr>
            ))}
          </tbody>
        </table>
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
