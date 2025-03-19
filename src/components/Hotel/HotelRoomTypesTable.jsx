import React, { useState, useEffect } from 'react';
import { Pencil, Trash2, ChevronDown, ChevronRight, Info, Hotel, BedDouble, DoorClosed } from 'lucide-react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const HotelRoomsTable = ({ room, setUpdateFormData, setUpdateRoomId, setShowEditRoom, handleDelete }) => {
  // Group rooms by hotel
  const [expandedHotels, setExpandedHotels] = useState({});
  const [expandedRoomTypes, setExpandedRoomTypes] = useState({});
  const [groupedRooms, setGroupedRooms] = useState({});
  const [hoveredRoomId, setHoveredRoomId] = useState(null);
  
  useEffect(() => {
    // Group rooms by hotel and then by room type
    const hotelGroups = {};
  
    room.forEach(roomItem => {
      const hotelId = roomItem.roomType.hotels.hotelId;
      const hotelName = roomItem.roomType.hotels.hotelName;
      const roomTypeId = roomItem.roomType.roomTypeId;
      const roomType = roomItem.roomType.roomType;
  
      if (!hotelGroups[hotelId]) {
        hotelGroups[hotelId] = {
          hotelId,
          hotelName,
          roomTypes: {}
        };
      }
  
      if (!hotelGroups[hotelId].roomTypes[roomTypeId]) {
        hotelGroups[hotelId].roomTypes[roomTypeId] = {
          roomTypeId,
          roomType,
          rooms: []
        };
      }
  
      hotelGroups[hotelId].roomTypes[roomTypeId].rooms.push(roomItem);
    });
  
    setGroupedRooms(hotelGroups);
  
    // Initialize expanded state - expand the first hotel by default for better UX
    const initialExpandedState = {};
    const initialRoomTypeState = {};
    
    Object.keys(hotelGroups).forEach((hotelId, index) => {
      initialExpandedState[hotelId] = index === 0; // Expand first hotel
      
      // Also expand the first room type of the first hotel
      if (index === 0) {
        const roomTypeIds = Object.keys(hotelGroups[hotelId].roomTypes);
        roomTypeIds.forEach((roomTypeId, rtIndex) => {
          const key = `${hotelId}-${roomTypeId}`;
          initialRoomTypeState[key] = rtIndex === 0; // Expand only first room type
        });
      }
    });
  
    setExpandedHotels(initialExpandedState);
    setExpandedRoomTypes(initialRoomTypeState);
  }, [room]);
  
  const toggleHotelExpansion = (hotelId) => {
    setExpandedHotels(prev => ({
      ...prev,
      [hotelId]: !prev[hotelId]
    }));
  };
  
  const toggleRoomTypeExpansion = (e, hotelId, roomTypeId) => {
    e.stopPropagation(); // Prevent triggering hotel expansion
    const key = `${hotelId}-${roomTypeId}`;
    setExpandedRoomTypes(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Total room count for summary
  const totalRooms = Object.values(groupedRooms).reduce(
    (total, hotel) => {
      return total + Object.values(hotel.roomTypes).reduce(
        (roomTypeTotal, roomType) => roomTypeTotal + roomType.rooms.length,
        0
      );
    },
    0
  );

  // Available rooms count
  const availableRooms = Object.values(groupedRooms).reduce(
    (total, hotel) => {
      return total + Object.values(hotel.roomTypes).reduce(
        (roomTypeTotal, roomType) => roomTypeTotal + roomType.rooms.filter(r => r.roomAvailability).length,
        0
      );
    },
    0
  );
  
  return (
    <div className="rounded-lg overflow-hidden shadow-lg border border-gray-200">
      {/* Summary Stats */}
      <div className="bg-gray-100 p-4 flex justify-between items-center border-b">
        <h3 className="font-bold text-lg text-gray-800">Hotel Room Inventory</h3>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 p-2 rounded-full">
              <Hotel size={16} className="text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Hotels</p>
              <p className="font-bold">{Object.keys(groupedRooms).length}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-green-100 p-2 rounded-full">
              <FaCheckCircle size={16} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Available Rooms</p>
              <p className="font-bold">{availableRooms} / {totalRooms}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white sticky top-0 w-full z-30">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-sm uppercase">Details</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Room Number</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Room Availability</th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase">Action</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(groupedRooms).length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                  No rooms found. Add new rooms to get started.
                </td>
              </tr>
            ) : (
              Object.values(groupedRooms).map((hotelGroup) => (
                <React.Fragment key={hotelGroup.hotelId}>
                  {/* Hotel Row (Parent) */}
                  <tr 
                    className="bg-gradient-to-r from-orange-50 to-orange-100 cursor-pointer transition-all duration-300 ease-in-out border-t-2 border-orange-200"
                    onClick={() => toggleHotelExpansion(hotelGroup.hotelId)}
                  >
                    <td colSpan="4" className="px-6 py-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="bg-orange-200 p-2 rounded-lg shadow-sm mr-3">
                            <Hotel size={20} className="text-orange-600" />
                          </div>
                          <div>
                            <div className="flex items-center">
                              {expandedHotels[hotelGroup.hotelId] ? (
                                <ChevronDown size={20} className="text-orange-600 mr-2" />
                              ) : (
                                <ChevronRight size={20} className="text-orange-600 mr-2" />
                              )}
                              <span className="font-bold text-gray-800 text-lg">{hotelGroup.hotelName}</span>
                            </div>
                            <div className="text-sm text-gray-500 mt-1 ml-6">
                              {Object.values(hotelGroup.roomTypes).reduce((total, roomType) => total + roomType.rooms.length, 0)} rooms • 
                              {' '}{Object.values(hotelGroup.roomTypes).reduce((total, roomType) => total + roomType.rooms.filter(r => r.roomAvailability).length, 0)} available
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {expandedHotels[hotelGroup.hotelId] ? 'Collapse Hotel' : 'Expand Hotel'}
                        </div>
                      </div>
                    </td>
                  </tr>

                  {/* Room Type and Room Rows */}
                  {expandedHotels[hotelGroup.hotelId] && Object.values(hotelGroup.roomTypes).map((roomTypeGroup) => {
                    const roomTypeKey = `${hotelGroup.hotelId}-${roomTypeGroup.roomTypeId}`;
                    return (
                      <React.Fragment key={roomTypeGroup.roomTypeId}>
                        {/* Room Type Row (Child) */}
                        <tr 
                          className="bg-gradient-to-r from-blue-50 to-blue-100 hover:bg-blue-100 cursor-pointer transition-all duration-300 ease-in-out border-t border-blue-200"
                          onClick={(e) => toggleRoomTypeExpansion(e, hotelGroup.hotelId, roomTypeGroup.roomTypeId)}
                        >
                          <td colSpan="4" className="px-6 py-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="ml-8 bg-blue-200 p-2 rounded-lg shadow-sm mr-3">
                                  <BedDouble size={18} className="text-blue-600" />
                                </div>
                                <div>
                                  <div className="flex items-center">
                                    {expandedRoomTypes[roomTypeKey] ? (
                                      <ChevronDown size={18} className="text-blue-600 mr-2" />
                                    ) : (
                                      <ChevronRight size={18} className="text-blue-600 mr-2" />
                                    )}
                                    <span className="font-medium text-gray-800">{roomTypeGroup.roomType}</span>
                                  </div>
                                  <div className="text-sm text-gray-500 mt-1 ml-6">
                                    {roomTypeGroup.rooms.length} rooms • {roomTypeGroup.rooms.filter(r => r.roomAvailability).length} available
                                  </div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-500">
                                {expandedRoomTypes[roomTypeKey] ? 'Collapse Rooms' : 'Expand Rooms'}
                              </div>
                            </div>
                          </td>
                        </tr>

                        {/* Individual Room Rows (Grandchild) */}
                        {expandedRoomTypes[roomTypeKey] && roomTypeGroup.rooms.map((roomItem) => (
                          <tr 
                            key={roomItem.roomId} 
                            className={`transition-all duration-300 ease-in-out bg-white border-b border-gray-100 ${hoveredRoomId === roomItem.roomId ? "bg-gray-50" : ""}`}
                            onMouseEnter={() => setHoveredRoomId(roomItem.roomId)}
                            onMouseLeave={() => setHoveredRoomId(null)}
                          >
                            <td className="px-6 py-3">
                              <div className="flex items-center">
                                <div className="ml-16 mr-3">
                                  <DoorClosed size={16} className="text-gray-400" />
                                </div>
                                <span className="text-gray-600">Room</span>
                              </div>
                            </td>
                            <td className="px-6 py-3 text-center font-mono text-gray-800 font-medium">{roomItem.roomNumber}</td>
                            <td className="px-6 py-3 text-center">
                              <div className={`inline-flex items-center justify-center gap-2 py-1 px-3 rounded-full ${
                                roomItem.roomAvailability 
                                  ? "bg-green-100 text-green-800" 
                                  : "bg-red-100 text-red-800"
                              }`}>
                                {roomItem.roomAvailability ? (
                                  <FaCheckCircle className="text-green-500" size={16} />
                                ) : (
                                  <FaTimesCircle className="text-red-500" size={16} />
                                )}
                                <span className="text-sm font-medium">
                                  {roomItem.roomAvailability ? "Available" : "Unavailable"}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-3 text-center">
                              <div className="flex justify-center gap-3">
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setUpdateFormData({
                                      room_id: roomItem.roomId,
                                      room_number: roomItem.roomNumber,
                                      room_availability: roomItem.roomAvailability,
                                      room_type_id: roomItem.roomTypeId,
                                    });
                                    setUpdateRoomId(roomItem.roomId);
                                    setShowEditRoom(true);
                                  }} 
                                  className="text-blue-500 hover:text-blue-700 hover:bg-blue-100 p-2 rounded-full transition"
                                  title="Edit Room"
                                >
                                  <Pencil size={16} />
                                </button>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(roomItem.roomId);
                                  }} 
                                  className="text-red-500 hover:text-red-700 hover:bg-red-100 p-2 rounded-full transition"
                                  title="Delete Room"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HotelRoomsTable;