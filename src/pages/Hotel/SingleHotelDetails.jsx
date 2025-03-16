import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Phone, Star, Wifi, Coffee, Tv, Bath, Car, Utensils, Users, ArrowRight, Check, X, ChevronDown } from 'lucide-react';
import MainpageWrapper from '../../components/MainpageWrapper';
import BookForm from '../../components/Hotel/BookForm';

const facilities = [
  { icon: Wifi, name: 'Free WiFi', description: 'High-speed internet throughout the property' },
  { icon: Coffee, name: 'Room Service', description: 'Available 24/7' },
  { icon: Tv, name: 'Smart TV', description: 'With streaming services' },
  { icon: Bath, name: 'Private Bath', description: 'Luxury toiletries included' },
  { icon: Car, name: 'Free Parking', description: 'Secure on-site parking' },
  { icon: Utensils, name: 'Restaurant', description: 'On-site dining options' },
];

const roomFeatures = [
  { name: 'Air Conditioning', available: true },
  { name: 'Private Bathroom', available: true },
  { name: 'Free WiFi', available: true },
  { name: 'TV', available: true },
  { name: 'Mini Fridge', available: true },
  { name: 'Coffee Maker', available: false },
];

const SingleHotelDetails = () => {
  const { name } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showAmenityDetails, setShowAmenityDetails] = useState(null);

  useEffect(() => {
    const fetchHotelData = async () => {
      try {
        const response = await axios.get(`http://localhost:8086/api/v1/hotels/allInfo/${name}`);
        setHotel(response.data);
        console.log(response.data);
      } catch (err) {
        setError('Failed to fetch hotel details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (name) {
      fetchHotelData();
    }
  }, [name]);

  const toggleRoomDetails = (roomId) => {
    setSelectedRoom(selectedRoom === roomId ? null : roomId);
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-xl">{error || 'Hotel not found'}</div>
      </div>
    );
  }

  return (
    <MainpageWrapper>
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div 
        className="relative w-full h-[50vh] sm:h-[60vh] md:h-[65vh] lg:h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: `url(http://localhost:8086/${hotel?.hotelImageUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white w-full max-w-4xl px-4">
            <div className='z-10 text-white text-center px-4 md:px-8 max-w-6xl mx-auto pt-16 sm:pt-24 md:pt-32'>
              <h2 className='font-bold text-2xl sm:text-3xl md:text-5xl lg:text-6xl uppercase tracking-wide max-w-5xl mx-auto leading-tight mb-4 sm:mb-6 md:mb-8'>
                {hotel?.hotelName || 'Luxury Hotel'}
              </h2>
              <p className='uppercase tracking-wider text-sm sm:text-base md:tracking-[6px] mb-4 md:mb-5 opacity-90'>
                Experience luxury accommodations in the heart of {hotel?.hotelDestination || 'Paradise'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:gap-6 pb-4 sm:pb-6 md:pb-8">
              <div className="flex items-center gap-1 sm:gap-2 bg-black/30 px-2 sm:px-3 py-1 rounded-full backdrop-blur-sm border border-gray-500/30 text-sm sm:text-base">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{hotel?.hotelDestination || 'Location'}</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 bg-black/30 px-2 sm:px-3 py-1 rounded-full backdrop-blur-sm border border-gray-500/30 text-sm sm:text-base">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{hotel?.hotelContact || 'Contact'}</span>
              </div>
              <div className="flex items-center gap-1 bg-black/30 px-2 sm:px-3 py-1 rounded-full backdrop-blur-sm border border-gray-500/30 text-sm sm:text-base">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-current text-yellow-400" />
                ))}
                <span className="ml-1">5.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='container mx-auto relative'>
        <div className='bg-accent/20 mt-4 p-4 lg:absolute lg:left-0 lg:right-0 lg:p-0 lg:-top-12 lg:z-30 lg:shadow-xl'>
          <BookForm />
        </div>
        </div>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        {/* Hotel Information Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6 sm:mb-8">
          <div className="flex border-b overflow-x-auto scrollbar-none">
            <button 
              onClick={() => setActiveTab('description')}
              className={`px-4 sm:px-6 py-3 sm:py-4 font-medium transition-colors whitespace-nowrap ${activeTab === 'description' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-blue-500'}`}
            >
              About
            </button>
            <button 
              onClick={() => setActiveTab('amenities')}
              className={`px-4 sm:px-6 py-3 sm:py-4 font-medium transition-colors whitespace-nowrap ${activeTab === 'amenities' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-blue-500'}`}
            >
              Amenities
            </button>
          </div>
          
          <div className="p-4 sm:p-6">
            {activeTab === 'description' && (
              <div className="animate-fadeIn">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">About this hotel</h2>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {hotel?.hotelDescription || 'Hotel description not available.'}
                </p>
              </div>
            )}
            
            {activeTab === 'amenities' && (
              <div className="animate-fadeIn">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Hotel Amenities</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                  {facilities.map((facility, index) => (
                    <div 
                      key={index}
                      className="p-3 sm:p-4 bg-gray-50 rounded-lg hover:bg-white transition-colors border border-gray-100 cursor-pointer"
                      onClick={() => setShowAmenityDetails(facility)}
                    >
                      <div className="flex items-center gap-2 sm:gap-3">
                        <facility.icon className="text-blue-600" size={18} />
                        <h3 className="font-semibold text-sm sm:text-base">{facility.name}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">{facility.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

       
        {/* <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Available Rooms</h2>
          <div className="space-y-4 sm:space-y-6">
            {hotel?.roomTypes && hotel.roomTypes.map(roomType => (
              <div 
                key={roomType.roomTypeId} 
                className="border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-1/3 h-48 sm:h-56 md:h-auto">
                    <img 
                      src={`http://localhost:8086/${roomType.roomImageUrl}`} 
                      alt={roomType.roomImageUrl} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-6 flex-1">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-3 sm:mb-4">
                      <div className="mb-2 sm:mb-0">
                        <h3 className="text-lg sm:text-xl font-bold mb-1">{roomType.roomType || 'Room'}</h3>
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                          <Users size={16} />
                          <span>Sleeps {roomType.roomCapacity || 'N/A'}</span>
                        </div>
                      </div>
                      <div className="text-left sm:text-right w-full sm:w-auto">
                        <div className="text-xl sm:text-2xl font-bold text-blue-600">
                          ${roomType.roomPrice || 'N/A'}<span className="text-sm font-normal text-gray-600">/night</span>
                        </div>
                        <button 
                          onClick={() => toggleRoomDetails(roomType.roomTypeId)}
                          className="text-blue-600 hover:text-blue-700 flex items-center gap-1 mt-1 sm:mt-2"
                        >
                          {selectedRoom === roomType.roomTypeId ? 'Hide Details' : 'View Details'} 
                          <ChevronDown size={16} className={`transition-transform ${selectedRoom === roomType.roomTypeId ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                    </div>
                    
                    {selectedRoom === roomType.roomTypeId && (
                      <div className="animate-slideDown">
                        <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                          {roomType.roomDescription || 'No description available.'}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
                          {roomFeatures.map((feature, index) => (
                            <div key={index} className="flex items-center gap-2">
                              {feature.available ? (
                                <Check className="text-green-500" size={16} />
                              ) : (
                                <X className="text-red-500" size={16} />
                              )}
                              <span className="text-xs sm:text-sm">{feature.name}</span>
                            </div>
                          ))}
                        </div>
                        <button className="w-full bg-blue-600 text-white py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
                          Book Now <ArrowRight size={16} />
                        </button>
                        
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 sm:p-8 mb-8">
  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Available Rooms</h2>
  <div className="space-y-6">
    {hotel?.roomTypes && hotel.roomTypes.map(roomType => (
      <div 
        key={roomType.roomTypeId} 
        className="border rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300"
      >
        <div className="flex flex-col md:flex-row">
          {/* Image container with fixed dimensions and hover effect */}
          <div className="w-full md:w-1/3 h-56 md:h-64 flex-shrink-0 overflow-hidden relative group">
            <img 
              src={`http://localhost:8086/${roomType.roomImageUrl}`} 
              alt={roomType.roomImageUrl} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black bg-opacity-10 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
          </div>

          {/* Content section */}
          <div className="p-6 sm:p-8 flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 sm:mb-6">
              <div className="mb-3 sm:mb-0">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{roomType.roomType || 'Room'}</h3>
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <Users size={18} className="text-gray-500" />
                  <span>Sleeps {roomType.roomCapacity || 'N/A'}</span>
                </div>
              </div>
              <div className="text-left sm:text-right w-full sm:w-auto">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600">
                  ${roomType.roomPrice || 'N/A'}<span className="text-sm font-normal text-gray-600">/night</span>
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
            
            {/* Expandable details section */}
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${selectedRoom === roomType.roomTypeId ? 'max-h-[500px]' : 'max-h-0'}`}>
              <div className="pt-4">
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
                <button className="w-full bg-blue-600 text-white py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base font-semibold">
                  Book Now <ArrowRight size={18} className="inline-block" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>


      </div>
    </div>
  </MainpageWrapper>
  );
};

export default SingleHotelDetails;