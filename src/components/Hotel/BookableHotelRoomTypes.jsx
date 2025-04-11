import { useState } from 'react';
import { Users, ChevronDown, Check, X, ArrowRight, Coffee, Wifi, Tv, Wind } from 'lucide-react';
import HotelReservationForm from './HotelReservationForm';
export default function BookableHotelRoomTypes({ availableRoomTypes, hotel, startDate, endDate }) {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showReservationForm, setShowReservationForm] = useState(false);
  const [roomCapacity, setRoomCapacity] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    hotels: '',
    room_type: '',
    amount: '',
    arrivalDate: '',
    departureDate: '',
    guest: 1,
    pickup: '',
    specialRequests: '',
    country: '',
    hotelName:'',
    roomTypeName:''
  });
  console.log(availableRoomTypes)
    // Enhanced room features with icons
  const roomFeatures = [
    { name: 'Free WiFi', available: true, icon: <Wifi size={16} /> },
    { name: 'Air Conditioning', available: true, icon: <Wind size={16} /> },
    { name: 'Room Service', available: true, icon: <Coffee size={16} /> },
    { name: 'Smart TV', available: true, icon: <Tv size={16} /> },
    { name: 'Mini Bar', available: false, icon: <Coffee size={16} /> },
    { name: 'Breakfast Included', available: false, icon: <Coffee size={16} /> }
  ];

  const toggleRoomDetails = (roomTypeId) => {
    if (selectedRoom === roomTypeId) {
      setSelectedRoom(null);
    } else {
      setSelectedRoom(roomTypeId);
    }
  };
  if(availableRoomTypes.length===0){
    return(
      <div className="flex flex-col items-center justify-center h-64 w-full gap-5">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 "></div>
      <p className="text-red-500 bg-red-50 px-4 py-3 rounded-lg"> No Rooms Available
      </p>
    </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 sm:p-8 mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Available Rooms</h2>
      <div className="space-y-6">
        {availableRoomTypes && availableRoomTypes.map(roomType => (
          <div 
            key={roomType.roomTypeId} 
            className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex flex-col md:flex-row">
              {/* Image container with fixed dimensions, hover effect, and availability badge */}
              <div className="w-full md:w-1/3 h-56 md:h-64 flex-shrink-0 overflow-hidden relative group">
                <img 
                  src={`http://localhost:8086${roomType.roomImageUrl}`} 
                  alt={roomType.roomType} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
                
                {/* Available rooms badge in top right corner */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 bg-opacity-60 text-white text-sm font-medium rounded-full backdrop-blur-sm">
                  {roomType.availableRooms} {roomType.availableRooms === 1 ? 'room' : 'rooms'} left
                </div>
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
                      Rs. {roomType.roomPrice || 'N/A'}<span className="text-sm font-normal text-gray-600">/night</span>
                    </div>
                    <button 
                      onClick={() => toggleRoomDetails(roomType.roomTypeId)}
                      className="text-blue-600 hover:text-blue-700 flex items-center gap-1 mt-2 sm:mt-3 transition-colors duration-200"
                    >
                      {selectedRoom === roomType.roomTypeId ? 'Hide Details' : 'View Details'} 
                      <ChevronDown size={18} className={`transition-transform duration-200 ${selectedRoom === roomType.roomTypeId ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-4">
                  {roomFeatures.slice(0, 4).map((feature, index) => (
                    feature.available && (
                      <span key={index} className="inline-flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {feature.icon}
                        {feature.name}
                      </span>
                    )
                  ))}
                </div>
                
                {/* Expandable details section */}
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${selectedRoom === roomType.roomTypeId ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                      Experience comfort and style in our well-appointed accommodation featuring modern amenities and plush bedding for a restful stay.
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
                    <button 
                      className={`w-full py-3 sm:py-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base font-semibold
                        ${roomType.availableRooms > 0 
                          ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
                      onClick={() => {if (roomType.availableRooms > 0) {
                        setShowReservationForm(true);
                        setRoomCapacity(roomType.roomCapacity);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          hotels: hotel.hotelId,
                          roomType: roomType.roomTypeId , 
                          amount: roomType.roomPrice,
                          arrivalDate: startDate,
                          departureDate: endDate,
                          guest: 1,
                          pickup: '',
                          specialRequests: '',
                          country: '',
                          hotelName: hotel.hotelName,
                          roomTypeName: roomType.roomType
                      })}}
                        
                      }
                      disabled={roomType.availableRooms < 1}
                    >
                      {roomType.availableRooms > 0 ? (
                        <>Reserve Now <ArrowRight size={18} className="inline-block" /></>
                      ) : (
                        'No Rooms Available'
                      )}
                    </button>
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
          formData={formData}
          setFormData={setFormData}   
          roomCapacity={roomCapacity}     
        />
      )}
    </div>
  );
}
