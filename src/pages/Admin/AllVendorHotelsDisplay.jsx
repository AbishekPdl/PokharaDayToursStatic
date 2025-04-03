import React, { useState, useEffect } from "react";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import {

  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  Bed,

} from "lucide-react";
import axios from "axios";

const AllVendorHotelsDisplay = ({reloadTrigger}) => {
  const [allVendorHotels, setAllVendorHotels] = useState([]);
  const [expandedVendors, setExpandedVendors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8086/api/public/all-hotels`
        );
        setAllVendorHotels(response.data);
        console.log(response.data);
      } catch (error) {
        setError("Error fetching tour vendorHotels");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [reloadTrigger]);

  // Group hotels by vendor
  const hotelsByVendor = allVendorHotels.reduce((acc, hotel) => {
    const vendorId = hotel.vendor_id;
    if (!acc[vendorId]) {
      acc[vendorId] = {
        vendorId: vendorId,
        vendorName: hotel.vendorName,
        hotels: [],

      };
    }
    acc[vendorId].hotels.push(hotel);
    return acc;
  }, {});

  const toggleVendor = (vendorId) => {
    setExpandedVendors((prev) => ({
      ...prev,
      [vendorId]: !prev[vendorId],
    }));
  };

  if (loading) return <Loading />;
  if (error) {
    return (
      <>
        <Loading />
        <p className="text-center text-red-500 font-medium flex justify-center">
          Error fetching tour vendorHotels: {error}
        </p>
      </>
    );
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg h-[500px] flex flex-col">
      <div className="flex justify-between items-center mb-6 lg:pt-2 pt-20">
        <Header category="Dashboard" title="All Vendor Hotels" />
      </div>

      <div className="mt-2 flex-grow overflow-y-auto">
        {" "}
        {/* Changed this div to be scrollable */}
        <div className="space-y-2">
          {Object.values(hotelsByVendor).map((vendor, vendorIndex) => (
            <div
              key={vendor.vendorId}
              className="border border-gray-200 rounded-lg overflow-hidden shadow-sm"
            >
              {/* Vendor Header */}
              <div
                className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${
                  expandedVendors[vendor.vendorId]
                    ? "bg-gradient-to-r from-orange-50 to-orange-100 border-b border-orange-100"
                    : "hover:bg-orange-50"
                }`}
                onClick={() => toggleVendor(vendor.vendorId)}
              >
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white mr-3">
                    <span className="font-semibold text-sm">
                      {vendorIndex + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {vendor.vendorName}
                  </h3>
                </div>

                <div className="flex items-center">
                  <span className="mr-4 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium">
                    {vendor.hotels.length} hotels
                  </span>
                  {expandedVendors[vendor.vendorId] ? (
                    <ChevronUp className="text-orange-600" size={20} />
                  ) : (
                    <ChevronDown className="text-orange-600" size={20} />
                  )}
                </div>
              </div>

              {/* Expanded Content - List View */}
              {expandedVendors[vendor.vendorId] && (
                <div className="bg-white divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
                  
                  {/* Added max-height and scroll */}
                  {vendor.hotels.map((hotel) => (
                    <div
                      key={hotel.hotelId}
                      className="p-4 hover:bg-orange-50 transition-colors"
                    >
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Hotel Image */}
                        <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 border border-orange-100">
                          <img
                            src={`http://localhost:8086${hotel.hotelImageUrl}`}
                            alt={hotel.hotelName}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Hotel Details */}
                        <div className="flex-grow">
                          <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-lg text-gray-800">
                              {hotel.hotelName}
                            </h4>
                            <span className="font-medium text-orange-600 text-lg">
                              Price: Rs. {hotel.hotelPrice}
                            </span>
                          </div>

                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                            {hotel.hotelDescription}
                          </p>

                          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div className="flex items-center text-orange-700">
                              <MapPin size={16} className="mr-1" />
                              <span className="text-sm">
                                location: {hotel.hotelDestination}
                              </span>
                            </div>
                            <div className="flex items-center text-orange-700">
                              <Phone size={16} className="mr-1" />
                              <span className="text-sm">
                                Contact: {hotel.hotelContact}
                              </span>
                            </div>
                            <div className="flex items-center text-orange-700">
                              <Bed size={16} className="mr-1" />
                              <span className="text-sm">
                                {hotel.roomTypes && hotel.roomTypes.length > 0
                                  ? `${hotel.roomTypes.length} room types available`
                                  : "No room types configured"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllVendorHotelsDisplay;
