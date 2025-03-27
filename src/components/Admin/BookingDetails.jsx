import React from 'react';
import axios from 'axios';
import { CheckCircle2, AlertCircle} from 'lucide-react';
import { toast } from 'react-toastify';

const BookingDetails = ({ booking, onClose, setUpdateFormData, updateFormData, setReloadTrigger }) => {
  if (!booking) return null;
    
  const handleUpdate = async () => {
    try {
      const response = await axios.patch(
        `http://localhost:8086/api/super-admin/update-program/${booking.bookingId}`, 
        null,
        {
          params: {
            programStatus: updateFormData.programStatus,
            programRemarks: updateFormData.programRemarks
          },
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        }
      );
      
      if (response.status === 200) { 
        toast.success("Form updated successfully");
        setReloadTrigger(prev=>!prev);
      } else {
        toast.error("Error while updating form")
      }
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error("Error updating booking: " + error.message);
    }
  };
  const toggleActiveStatus = () => {
    setUpdateFormData(prev => ({ ...prev, programStatus: !prev.programStatus }));
  };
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
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Booking Details</h2>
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
                <p className="text-sm text-gray-500 mb-2">Package Name</p>
                <p className="font-medium text-gray-900 text-lg">{booking.packageName}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Arrival Date</p>
                <p className="font-medium text-gray-900 text-lg">{booking.arrivalDate}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Number of Guests</p>
                <p className="font-medium text-gray-900 text-lg">{booking.guests}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Pickup Service</p>
                <p className="font-medium text-gray-900 text-lg">{booking.pickup}</p>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 transform transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-500 rounded-lg shadow-md transform transition-all duration-300 hover:rotate-12">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Payment Details</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Total Amount</p>
                <p className="font-medium text-gray-900 text-lg">{booking.total_amount}</p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Transaction Code</p>
                <p className="font-medium text-gray-900 text-lg font-mono">{booking.transaction_code}</p>
              </div>
              <div className="col-span-2 bg-white p-5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]">
                <p className="text-sm text-gray-500 mb-2">Payment Status</p>
                <span className="px-4 py-1.5 inline-flex text-sm font-semibold rounded-full bg-green-100 text-green-800 transition-all duration-300 hover:bg-green-200">
                  {booking.status}
                </span>
              </div>
            </div>
          </div>
              {/* Program Remarks Toggle */}
              <div className="space-y-1">
                <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                  Program Status
                </label>
                <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200">
                <div className="flex items-center gap-2">
                  {updateFormData.programStatus ? (
                    <CheckCircle2 className="text-green-500" size={20} />
                  ) : (
                    <AlertCircle className="text-red-500" size={20} />
                  )}
                  <span className="text-sm font-medium">
                    {updateFormData.programStatus ? 'Complete' : 'Pending'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleActiveStatus}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    updateFormData.programStatus ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      updateFormData.programStatus ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Add programRemarks field */}
              <div className="mt-4">
                <label className="block text-xs font-medium uppercase tracking-wider text-gray-500 mb-2">
                  Program Remarks
                </label>
                <textarea
                  className="w-full p-2 rounded-lg border border-gray-200"
                  value={updateFormData.programRemarks || ''}
                  onChange={(e) => setUpdateFormData(prev => ({ ...prev, programRemarks: e.target.value }))}
                  placeholder="Enter remarks"
                />
              </div>

              {/* Add update button */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleUpdate}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Update
                </button>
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

export default BookingDetails;