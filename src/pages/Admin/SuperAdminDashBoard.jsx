import { React, useEffect, useState } from "react";
import { FcBullish, FcMoneyTransfer, FcSalesPerformance } from "react-icons/fc";
import { FaMoneyBillAlt, FaChartLine, FaUsers, FaHotel, FaBed, FaGlobe } from "react-icons/fa";
import { MdPending, MdCheckCircle, MdCancel } from "react-icons/md";
import { StateContext } from "../../contexts/SuperContextProvider";
import { useContext } from "react";
import { Header } from "../../components/Admin";
import api from "../../api/api";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SuperAdminDashBoard = () => {
  const { currentColor } = useContext(StateContext);
  const [stats, setStats] = useState(null);
  const [hotelStats, setHotelStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //super admin
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/api/super-admin/super-admin-stats`);
        // console.log(response.data);
        setStats(response.data);
        console.log("Dashboard",response.data)
      } catch (err) {
        console.error("Error fetching stats:", err);
        setError("Failed to load dashboard data");
      }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchHotelStats = async () => {
      try {
        const response = await api.get(
          "/api/super-admin/hotel-dashboard-stats"
        );
        setHotelStats(response.data);
        console.log("Hotel stats:", response.data);
        
      } catch (error) {
        setError("Error fetching bookings");

        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotelStats();
  }, []);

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

  // General stats
  const revenueChangePercentage = stats?.monthlyGrowthRate || 0;
  const pcColor =
    revenueChangePercentage >= 0 ? "text-green-500" : "text-red-500";
  const percentageDisplay = `${
    revenueChangePercentage >= 0 ? "+" : ""
  }${revenueChangePercentage}%`;

  // Hotel stats
  const hotelRevenueGrowthRate = hotelStats?.hotelRevenueGrowthRate || 0;
  const hotelPcColor =
    hotelRevenueGrowthRate >= 0 ? "text-green-500" : "text-red-500";
  const hotelPercentageDisplay = `${
    hotelRevenueGrowthRate >= 0 ? "+" : ""
  }${hotelRevenueGrowthRate}%`;

  // Prepare data for visualizations
  const prepareBookingsByVendorData = () => {
    if (!hotelStats?.bookingsByVendor || !hotelStats?.hotelVendorNames) return [];
    
    return Object.entries(hotelStats.bookingsByVendor).map(([vendorId, count]) => ({
      name: hotelStats.hotelVendorNames[vendorId] || `Vendor ${vendorId}`,
      value: count
    }));
  };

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

  const vendorData = prepareBookingsByVendorData();
  const roomTypeData = prepareBookingsByRoomTypeData();
  const countryData = prepareBookingsByCountryData();
  const monthlyData = prepareMonthlyData();

  // COLORS for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  const dashboardCards = [
    {
      icon: <FcMoneyTransfer size={30} />,
      amount: `Rs. ${stats?.totalRevenue?.toLocaleString() || 0}`,
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Revenue",
      description: "All-time revenue generated",
    },
    {
      icon: <FcSalesPerformance size={30} />,
      amount: `Rs. ${stats?.currentMonthRevenue?.toLocaleString() || 0}`,
      percentage: percentageDisplay,
      pcColor,
      title: "Monthly Revenue",
      description: "Current month performance",
    },
    {
      icon: <FaUsers size={30} className="text-blue-500" />,
      amount: stats?.totalBookings?.toLocaleString() || 0,
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Bookings",
      description: "Completed bookings",
    },
  ];

  const hotelDashboardCards = [
    {
      icon: <FaMoneyBillAlt size={30} className="text-green-500" />,
      amount: `Rs. ${hotelStats?.totalHotelRevenue?.toLocaleString() || 0}`,
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Hotel Revenue",
      description: "All-time hotel revenue",
    },
    {
      icon: <FcSalesPerformance size={30} />,
      amount: `Rs. ${hotelStats?.currentMonthHotelRevenue?.toLocaleString() || 0}`,
      percentage: hotelPercentageDisplay,
      pcColor: hotelPcColor,
      title: "Monthly Hotel Revenue",
      description: "Current month hotel performance",
    },
    {
      icon: <FaHotel size={30} className="text-blue-500" />,
      amount: hotelStats?.totalHotelVendors?.toLocaleString() || 0,
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Hotel Vendors",
      description: "Active hotel partners",
    },
  ];

  const bookingStatusCards = [
    {
      icon: <FaUsers size={30} className="text-blue-500" />,
      amount: hotelStats?.totalHotelBookings?.toLocaleString() || 0,
      title: "Total Hotel Bookings",
      description: "All hotel bookings",
    },
    {
      icon: <MdCheckCircle size={30} className="text-green-500" />,
      amount: hotelStats?.confirmedHotelBookings?.toLocaleString() || 0,
      title: "Confirmed Bookings",
      description: "Confirmed hotel bookings",
    },
    {
      icon: <MdPending size={30} className="text-yellow-500" />,
      amount: hotelStats?.pendingHotelBookings?.toLocaleString() || 0,
      title: "Pending Bookings",
      description: "Awaiting confirmation",
    },
    {
      icon: <MdCancel size={30} className="text-red-500" />,
      amount: hotelStats?.cancelledHotelBookings?.toLocaleString() || 0,
      title: "Cancelled Bookings",
      description: "Cancelled reservations",
    },
  ];

  const packageData = [];
  if (stats?.bookingsByPackage) {
    Object.entries(stats.bookingsByPackage).forEach(([name, count]) => {
      packageData.push({ name, count });
    });
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg h-[600px] overflow-hidden">
      {/* Header */}
      <div className="lg:pt-2 pt-20">
        <Header
          category="Dashboard"
          title="Metrics and analytics"
        />
      </div>

      {/* Tabs for switching between General and Hotel dashboards */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-800 mb-4">General Dashboard</h2>
      </div>

      {/* Main Content - Scrollable area */}
      <div className="h-[400px] overflow-y-auto pb-8 ">
        {/* Top Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {dashboardCards.map((item, index) => (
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
                    {parseFloat(item.percentage).toFixed(2)}%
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

        {/* Bottom Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Comparison */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold dark:text-white">
                Revenue Comparison
              </h2>
              <div className="flex items-center space-x-4">
                <span className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <FcBullish className="mr-1" /> Current
                </span>
                <span className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <FcBullish className="mr-1" /> Previous
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Previous Month
                  </p>
                  <p className="text-2xl font-semibold dark:text-white">
                    Rs. {stats?.previousMonthRevenue?.toLocaleString() || 0}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Change
                  </p>
                  <p className={`text-lg font-medium ${pcColor}`}>
                     {parseFloat(percentageDisplay).toFixed(2)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Current Month
                  </p>
                  <p className="text-2xl font-semibold dark:text-white">
                    Rs. {stats?.currentMonthRevenue?.toLocaleString() || 0}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Growth Rate
                  </p>
                  <p className={`text-lg font-medium ${pcColor}`}>
                     {parseFloat(percentageDisplay).toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Package Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-semibold mb-6 dark:text-white">
              Bookings by Package and Activities
            </h2>

            {packageData.length > 0 ? (
              <div className="space-y-4">
                {packageData.map((item, index) => {
                  const colors = [
                    "bg-blue-100 text-blue-800",
                    "bg-green-100 text-green-800",
                    "bg-purple-100 text-purple-800",
                    "bg-yellow-100 text-yellow-800",
                    "bg-red-100 text-red-800",
                  ];
                  const colorClass = colors[index % colors.length];

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        <span
                          className={`w-3 h-3 rounded-full mr-3 ${colorClass.replace(
                            "text",
                            "bg"
                          )}`}
                        ></span>
                        <span className="text-sm font-medium dark:text-white">
                          {item.name}
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${colorClass}`}
                      >
                        {item.count.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 dark:text-gray-400">
                  No package data available
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Hotel Dashboard Section */}
        <div className="mt-12 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Hotel Dashboard</h2>
        </div>

        {/* Hotel Stats Cards */}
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

        {/* Hotel Revenue Comparison */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold dark:text-white">
              Hotel Revenue Comparison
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

          {/* Bookings by Vendor */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <h2 className="text-lg font-semibold mb-6 dark:text-white">
              Bookings by Vendor
            </h2>
            <div className="h-64">
              {vendorData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={vendorData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      {vendorData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <p className="text-gray-500">No vendor data available</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Bookings by Room Type */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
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

      </div>

    </div>
  );
};

export default SuperAdminDashBoard;