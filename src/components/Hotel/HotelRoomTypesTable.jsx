import React, { useEffect, useState } from 'react';
import { Pencil, Trash2, ChevronDown, ChevronRight, Hotel, Bed, DoorClosed } from 'lucide-react';
import { FaMoneyBillWave } from 'react-icons/fa';

const HotelRoomTypesTable = ({ roomTypes, setUpdateFormData, setShowEditRoomType, setUpdateRoomTypeId, handleDelete }) => {
  const [groupedRoomTypes, setGroupedRoomTypes] = useState({});
  const [expandedHotels, setExpandedHotels] = useState({});
console.log(roomTypes)
  useEffect(() => {
    const hotelGroups = {};
    
    roomTypes.forEach(roomType => {
      const hotelId = roomType.hotelId; // Use direct hotelId from roomType
      const hotelName = roomType.hotels.hotelName;

      if (!hotelGroups[hotelId]) {
        hotelGroups[hotelId] = {
          hotelId,
          hotelName,
          roomTypes: []
        };
      }

      hotelGroups[hotelId].roomTypes.push(roomType);
    });

    setGroupedRoomTypes(hotelGroups);

    // Expand first hotel by default
    const hotelIds = Object.keys(hotelGroups);
    if (hotelIds.length > 0) {
      setExpandedHotels({ [hotelIds[0]]: true });
    }
  }, [roomTypes]);

  const toggleHotelExpansion = (hotelId) => {
    setExpandedHotels(prev => ({
      ...prev,
      [hotelId]: !prev[hotelId]
    }));
  };

  return (
    <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200">
      <div className="bg-gray-100 p-4 flex justify-between items-center border-b">
        <h3 className="font-bold text-lg text-gray-800">Hotel Room Types</h3>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 p-2 rounded-full">
              <Hotel size={16} className="text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Hotels</p>
              <p className="font-bold">{Object.keys(groupedRoomTypes).length}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 p-2 rounded-full">
              <Bed size={16} className="text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Room Types</p>
              <p className="font-bold">{roomTypes.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-sm uppercase">Hotel & Room Type</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Image</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Price</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Capacity</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(groupedRoomTypes).length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                  No room types found
                </td>
              </tr>
            ) : (
              Object.values(groupedRoomTypes).map((hotelGroup) => (
                <React.Fragment key={hotelGroup.hotelId}>
                  {/* Hotel Row */}
                  <tr 
                    className="bg-gradient-to-r from-orange-50 to-orange-100 cursor-pointer"
                    onClick={() => toggleHotelExpansion(hotelGroup.hotelId)}
                  >
                    <td colSpan="5" className="px-6 py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-orange-200 p-2 rounded-lg mr-3">
                            {expandedHotels[hotelGroup.hotelId] ? ( 
                              <ChevronDown size={20} className="text-orange-600 mr-2" />
                            ) : (
                                <ChevronRight size={20} className="text-orange-600 mr-2" />
                            )}
                          </div>
                          <div>
                            <span className="font-bold text-gray-800 text-lg">
                              {hotelGroup.hotelName}
                            </span>
                            <span className="ml-3 text-sm text-gray-500">
                              ({hotelGroup.roomTypes.length} room types)
                            </span>
                          </div>
      
                        </div>
                        <div className="text-sm text-gray-500">
                          {expandedHotels[hotelGroup.hotelId] ? 'Collapse Hotel' : 'Expand Hotel'}
                        </div>
                      </div>
                    </td>
                  </tr>

                  {/* Room Type Rows */}
                  {expandedHotels[hotelGroup.hotelId] && hotelGroup.roomTypes.map((roomType) => (
                    <tr 
                      key={roomType.roomTypeId}
                      className="bg-white border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="px-6 py-3">
                        <div className="flex items-center ml-8">
                          <div className="bg-gray-100 p-2 rounded-lg mr-3">
                            <Bed size={18} className="text-gray-600" />
                          </div>
                          <div>
                            <div className="font-medium text-gray-800">
                              {roomType.roomType}
                            </div>
                            <div className="text-sm text-gray-500">
                              {roomType.roomDescription}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-center">
                        <img 
                          src={`http://localhost:8086${roomType.roomImageUrl}`} 
                          alt={roomType.roomType}
                          className="w-16 h-12 object-cover rounded-md mx-auto"
                        />
                      </td>
                      <td className="px-6 py-3 text-center font-medium text-gray-800">
                        <div className="flex items-center justify-center gap-2">
                          <FaMoneyBillWave className="text-green-600" />
                          ${roomType.roomPrice}
                        </div>
                      </td>
                      <td className="px-6 py-3 text-center font-medium text-gray-800">
                        {roomType.roomCapacity} {roomType.roomCapacity === 1 ? 'Guest' : 'Guests'}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <div className="flex justify-center gap-3">
                          <button 
                            onClick={() => {
                              setUpdateFormData({
                                hotel_id: roomType.hotelId,
                                room_type: roomType.roomType,
                                room_description: roomType.roomDescription,
                                room_price: roomType.roomPrice,
                                room_image: roomType.ImageUrl
                                ,
                                room_capacity: roomType.roomCapacity,
                              })
                              setUpdateRoomTypeId(roomType.roomTypeId);
                              setShowEditRoomType(true);
                            }}
                            className="text-orange-500 hover:text-orange-700 hover:bg-orange-100 p-2 rounded-full transition"
                          >
                            <Pencil size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(roomType.roomTypeId)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-100 p-2 rounded-full transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HotelRoomTypesTable;