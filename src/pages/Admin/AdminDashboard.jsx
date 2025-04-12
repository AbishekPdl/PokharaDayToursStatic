import { React, useEffect, useState } from "react";
import { FcSalesPerformance } from "react-icons/fc";
import { FaMoneyBillAlt, FaUsers, FaHotel } from "react-icons/fa";
import { MdPending, MdCheckCircle, MdCancel } from "react-icons/md";
import { StateContext } from "../../contexts/SuperContextProvider";
import { useContext } from "react";
import { Header } from "../../components/Admin";
import api from "../../api/api";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashBoard = () => {
  const { currentColor } = useContext(StateContext);
  const [hotelStats, setHotelStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userDetails = JSON.parse(localStorage.getItem("user"));
  const vendorId = userDetails?.vendorId;

  // Fetch hotel stats for vendor
  useEffect(() => {
    const fetchHotelStats = async () => {
      try {
        if (!vendorId) {
          setError("Vendor ID not found");
          setLoading(false);
          return;
        }
        
        const response = await api.get(`/api/admin/hotel-dashboard-stats/${vendorId}`);
        setHotelStats(response.data);
        console.log("Hotel stats:", response.data);
      } catch (error) {
        setError("Error fetching hotel stats");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotelStats();
  }, [vendorId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  // Hotel revenue growth
  const hotelRevenueGrowthRate = hotelStats?.hotelRevenueGrowthRate || 0;
  const hotelPcColor = hotelRevenueGrowthRate >= 0 ? "text-green-500" : "text-red-500";
  const hotelPercentageDisplay = `${hotelRevenueGrowthRate >= 0 ? "+" : ""}${hotelRevenueGrowthRate}%`;

  // Prepare data for visualizations
  const prepareBookingsByRoomTypeData = () => {
    if (!hotelStats?.bookingsByRoomType) return [];
    
    return Object.entries(hotelStats.bookingsByRoomType).map(([roomType, count]) => ({
      name: roomType,
      value: count
    }));
  };

  const prepareBookingsByCountryData = () => {
    if (!hotelStats?.bookingsByCountry) return [];
    
    return Object.entries(hotelStats.bookingsByCountry).map(([country, count]) => ({
      name: country,
      value: count
    }));
  };

  const prepareMonthlyData = () => {
    if (!hotelStats?.bookingsByMonth || !hotelStats?.revenueByMonth) return [];
    
    const months = [...new Set([
      ...Object.keys(hotelStats.bookingsByMonth || {}),
      ...Object.keys(hotelStats.revenueByMonth || {})
    ])].sort();
    
    return months.map(month => {
      const [year, monthNum] = month.split('-');
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const displayMonth = `${monthNames[parseInt(monthNum) - 1]} ${year}`;
      
      return {
        name: displayMonth,
        bookings: hotelStats.bookingsByMonth?.[month] || 0,
        revenue: hotelStats.revenueByMonth?.[month] || 0
      };
    });
  };

  const roomTypeData = prepareBookingsByRoomTypeData();
  const countryData = prepareBookingsByCountryData();
  const monthlyData = prepareMonthlyData();

  // COLORS for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  // Hotel dashboard cards
  const hotelDashboardCards = [
    {
      icon: <FaMoneyBillAlt size={30} className="text-green-500" />,
      amount: `Rs. ${hotelStats?.totalHotelRevenue?.toLocaleString() || 0}`,
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Revenue",
      description: "All-time hotel revenue",
    },
    {
      icon: <FcSalesPerformance size={30} />,
      amount: `Rs. ${hotelStats?.currentMonthHotelRevenue?.toLocaleString() || 0}`,
      percentage: hotelPercentageDisplay,
      pcColor: hotelPcColor,
      title: "Monthly Revenue",
      description: "Current month performance",
    },
    {
      icon: <FaHotel size={30} className="text-blue-500" />,
      amount: hotelStats?.totalRooms?.toLocaleString() || 0, // Assuming this field exists or replace with appropriate one
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Rooms",
      description: "Available for booking",
    },
  ];

  // Booking status cards
  const bookingStatusCards = [
    {
      icon: <FaUsers size={30} className="text-blue-500" />,
      amount: hotelStats?.totalHotelBookings?.toLocaleString() || 0,
      title: "Total Bookings",
      description: "All hotel bookings",
    },
    {
      icon: <MdCheckCircle size={30} className="text-green-500" />,
      amount: hotelStats?.confirmedHotelBookings?.toLocaleString() || 0,
      title: "Confirmed",
      description: "Confirmed bookings",
    },
    {
      icon: <MdPending size={30} className="text-yellow-500" />,
      amount: hotelStats?.pendingHotelBookings?.toLocaleString() || 0,
      title: "Pending",
      description: "Awaiting confirmation",
    },
    {
      icon: <MdCancel size={30} className="text-red-500" />,
      amount: hotelStats?.cancelledHotelBookings?.toLocaleString() || 0,
      title: "Cancelled",
      description: "Cancelled bookings",
    },
  ];

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg h-[600px] overflow-hidden">
      {/* Header */}
      <div className="lg:pt-2 pt-20">
        <Header
          category="Dashboard"
          title="Hotel Performance"
        />
      </div>

      {/* Main Content - Scrollable area */}
      <div className="h-[400px] overflow-y-auto pb-8">
        {/* Top Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {hotelDashboardCards.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                  {item.icon}
                </div>
                {item.percentage && (
                  <span
                    className={`text-sm font-medium ${item.pcColor} bg-opacity-20 px-2 py-1 rounded`}
                  >
                    {item.percentage}
                  </span>
                )}
              </div>
              <div className="mt-4">
                <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  {item.title}
                </h3>
                <p className="text-2xl font-semibold mt-1 dark:text-white">
                  {item.amount}
                </p>
                <p className="text-xs text-gray-400 mt-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {bookingStatusCards.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                  {item.icon}
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                  {item.title}
                </h3>
                <p className="text-2xl font-semibold mt-1 dark:text-white">
                  {item.amount}
                </p>
                <p className="text-xs text-gray-400 mt-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Revenue Comparison */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold dark:text-white">
              Revenue Comparison
            </h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Previous Month
                </p>
                <p className="text-2xl font-semibold dark:text-white">
                  Rs. {hotelStats?.previousMonthHotelRevenue?.toLocaleString() || 0}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Change
                </p>
                <p className={`text-lg font-medium ${hotelPcColor}`}>
                  {hotelPercentageDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Current Month
                </p>
                <p className="text-2xl font-semibold dark:text-white">
                  Rs. {hotelStats?.currentMonthHotelRevenue?.toLocaleString() || 0}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Growth Rate
                </p>
                <p className={`text-lg font-medium ${hotelPcColor}`}>
                  {hotelPercentageDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly Trend Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-semibold mb-6 dark:text-white">
              Monthly Bookings & Revenue Trend
            </h2>
            <div className="h-64">
              {monthlyData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={monthlyData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="bookings" stroke="#8884d8" activeDot={{ r: 8 }} name="Bookings" />
                    <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#82ca9d" name="Revenue (Rs)" />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">No monthly data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Bookings by Country */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-semibold mb-6 dark:text-white">
              Bookings by Country
            </h2>
            <div className="h-64">
              {countryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={countryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {countryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">No country data available</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bookings by Room Type */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 mb-6">
          <h2 className="text-lg font-semibold mb-6 dark:text-white">
            Bookings by Room Type
          </h2>
          <div className="h-64">
            {roomTypeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={roomTypeData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" name="Bookings" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">No room type data available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashBoard;