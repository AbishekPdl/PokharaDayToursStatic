import { React, useState } from 'react';
import { Users, ChevronDown, Check, X, Coffee, Wifi, Tv, Wind, Calendar } from 'lucide-react';
import HotelReservationForm from './HotelReservationForm';


export default function HotelRoomTypes({ hotel }) {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showReservationForm, setShowReservationForm] = useState(false);

  const roomFeatures = [
    { name: 'Free WiFi', available: true, icon: <Wifi size={16} /> },
    { name: 'Air Conditioning', available: true, icon: <Wind size={16} /> },
    { name: 'Room Service', available: true, icon: <Coffee size={16} /> },
    { name: 'Smart TV', available: true, icon: <Tv size={16} /> },
    { name: 'Mini Bar', available: false, icon: <Coffee size={16} /> },
    { name: 'Breakfast Included', available: false, icon: <Coffee size={16} /> },
  ];

  const toggleRoomDetails = (roomTypeId) => {
    setSelectedRoom((prev) => (prev === roomTypeId ? null : roomTypeId));
  };

  return (
    <div div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 sm:p-8 mb-8 relative">
      {/* New Check Availability Button */}
      <div className="absolute top-4 right-4">
        <button  
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors duration-200"
        >
          <Calendar size={16} className="text-white" />
          Check Availability
        </button>
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Available Rooms</h2>
      <div className="space-y-6">
        {hotel?.roomTypes?.map((roomType) => (
          <div
            key={roomType.roomTypeId}
            className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex flex-col md:flex-row">
              {/* Image container with hover effect */}
              <div className="w-full md:w-1/3 h-56 md:h-64 flex-shrink-0 overflow-hidden relative group">
                <img
                  src={`http://localhost:8086${roomType.roomImageUrl}`}
                  alt={roomType.roomType}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
              </div>

              {/* Content section */}
              <div className="p-6 sm:p-8 flex-1">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4 sm:mb-6">
                  <div className="mb-3 sm:mb-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                      {roomType.roomType || 'Room'}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Users size={18} className="text-gray-500" />
                      <span>Sleeps {roomType.roomCapacity || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                      ${roomType.roomPrice || 'N/A'}
                      <span className="text-sm font-normal text-gray-600">/night</span>
                    </div>
                    <button
                      onClick={() => toggleRoomDetails(roomType.roomTypeId)}
                      className="text-blue-600 hover:text-blue-700 flex items-center gap-1 mt-2 sm:mt-3 transition-colors duration-200"
                    >
                      {selectedRoom === roomType.roomTypeId ? 'Hide Details' : 'View Details'}
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          selectedRoom === roomType.roomTypeId ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Quick feature tags */}
                <div className="flex flex-wrap gap-3 mb-4">
                  {roomFeatures.slice(0, 4).map(
                    (feature, index) =>
                      feature.available && (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                        >
                          {feature.icon}
                          {feature.name}
                        </span>
                      )
                  )}
                </div>

                {/* Expandable details section */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    selectedRoom === roomType.roomTypeId ? 'max-h-[500px]' : 'max-h-0'
                  }`}
                >
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                      {roomType.roomDescription || 'No description available.'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                      {roomFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          {feature.available ? (
                            <Check className="text-green-500" size={18} />
                          ) : (
                            <X className="text-red-500" size={18} />
                          )}
                          <span className="text-sm text-gray-700">{feature.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showReservationForm && (
        <HotelReservationForm
        setShowReservationForm={setShowReservationForm}
        showReservationForm={showReservationForm}
        />
      )}
    </div>
  );
}
