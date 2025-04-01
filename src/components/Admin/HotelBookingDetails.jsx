import {React, useState} from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import api from '../../api/api';

const HotelBookingDetails = ({ booking, onClose, setUpdateFormData, updateFormData, setReloadTrigger }) => {
  if (!booking) return null;
  const [isUpdating, setIsUpdating] = useState(false);
  console.log(updateFormData); 
  const handleUpdateBooking = async () => {
    setIsUpdating(true);
    console.log(updateFormData);
    try {
      const response = await api.patch(
        `/api/admin/update-booking-status/${booking.bookingId}`, 
        null,
        {
          params: {
            reservationStatus: updateFormData.reservationStatus,
            reservationRemarks: updateFormData.reservationRemarks
          }
        }
      );
      
      if (response.status === 200) { 
        toast.success("Status updated successfully");
        setReloadTrigger(prev=>!prev);
      } else {
        toast.error("Error while updating form")
      }
    } catch (error) {
      console.error('Error updating booking:', error);
    }finally{
      setIsUpdating(false);
    }
  };

  const calculateDuration = (arrival, departure) => {
    const arrivalDate = new Date(arrival);
    const departureDate = new Date(departure);
    
    const diffTime = Math.abs(departureDate - arrivalDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
  
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-[fadeIn_0.3s_ease-out]"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        animation: 'fadeIn 0.3s ease-out',
        '@keyframes fadeIn': {
          from: { opacity: 0 },
          to: { opacity: 1 }
        }
      }}
    >
      <div 
        className="bg-white rounded-xl p-8 max-w-4xl w-full mx-4 max-h-[85vh] overflow-y-auto shadow-2xl"
        style={{
          animation: 'slideIn 0.3s ease-out',
          '@keyframes slideIn': {
            from: { opacity: 0, transform: 'translateY(-10px)' },
            to: { opacity: 1, transform: 'translateY(0)' }
          }
        }}
      >
        {/* Header with hover effects */}
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-200 transition-all duration-300">
          <div className="transform transition-transform hover:scale-[1.02]">
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight"> Hotel Booking Details</h2>
            <p className="text-gray-500 mt-2 text-lg">Booking Reference: #{booking.bookingId}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-all duration-300 p-2 hover:bg-gray-100 rounded-full transform hover:rotate-90"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
  
        {/* Content Grid with hover animations */}
        <div className="grid gap-8">
          {/* Personal Information */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 transform transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-500 rounded-lg shadow-md transform transition-all duration-300 hover:rotate-12">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Personal Information</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Full Name</p>
                <p className="font-medium text-gray-900 text-lg">{booking.firstName} {booking.lastName}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Email Address</p>
                <p className="font-medium text-gray-900 text-lg">{booking.email}</p>
              </div>
            </div>
          </div>
  
          {/* Booking Information */}
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 border border-green-200 transform transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-500 rounded-lg shadow-md transform transition-all duration-300 hover:rotate-12">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Booking Information</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Hotel Name</p>
                <p className="font-medium text-gray-900 text-lg">{booking.hotelName}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Room Type</p>
                <p className="font-medium text-gray-900 text-lg">{booking.roomTypeName}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Arrival Date</p>
                <p className="font-medium text-gray-900 text-lg">{booking.arrivalDate}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Departure Date</p>
                <p className="font-medium text-gray-900 text-lg">{booking.departureDate}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Total Duration</p>
                <p className="font-medium text-gray-900 text-lg">
                  {calculateDuration(booking.arrivalDate, booking.departureDate)} days
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Number of Guests</p>
                <p className="font-medium text-gray-900 text-lg">{booking.guest}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Pickup Service</p>
                <p className="font-medium text-gray-900 text-lg">{booking.pickup}</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
      {/* Payment Information */}
      <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 transform transition-all duration-300 hover:shadow-lg hover:scale-105">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-purple-500 rounded-lg shadow-md transform transition-all duration-300 hover:rotate-12">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">Payment Details</h3>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-1">
          <p className="text-sm text-gray-500 mb-2">Total Amount</p>
          <p className="font-medium text-gray-900 text-lg">${booking.amount}</p>
        </div>
      </div>

      {/* Reservation Details - Combined section */}
      <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200 transform transition-all duration-300 hover:shadow-lg hover:scale-105">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-yellow-500 rounded-lg shadow-md transform transition-all duration-300 hover:rotate-12">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">Reservation Details</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <p className="text-sm text-gray-500 mb-2">Reservation Status</p>
            <select 
              className="w-full p-2 rounded-lg border border-gray-200"
              value={updateFormData.reservationStatus} 
              onChange={(e) => setUpdateFormData({ ...updateFormData, reservationStatus: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          
          <div className="bg-white p-5 rounded-lg shadow-sm md:row-span-2">
            <p className="text-sm text-gray-500 mb-2">Reservation Remarks</p>
            <textarea 
              className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-500" 
              placeholder="Enter remarks about the reservation..." 
              value={updateFormData.reservationRemarks || ''} 
              onChange={(e) => setUpdateFormData({ ...updateFormData, reservationRemarks: e.target.value })} 
              rows={4}
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <button 
            className="px-6 py-2 bg-yellow-500 text-white font-medium rounded-lg shadow-sm transition-all duration-300 hover:bg-yellow-600 hover:shadow-md flex items-center gap-2"
            onClick={handleUpdateBooking}
            disabled={isUpdating}
          >
            {isUpdating ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Updating...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Update Reservation</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>

  
          {/* Special Requests */}
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200 transform transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-orange-500 rounded-lg shadow-md transform transition-all duration-300 hover:rotate-12">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Special Requests</h3>
            </div>
            <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
              <p className="text-gray-700 text-lg">{booking.specialRequests || 'No special requests'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelBookingDetails;