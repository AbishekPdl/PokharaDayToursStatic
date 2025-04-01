import { React, useEffect, useState } from "react";
import { FcBullish, FcMoneyTransfer, FcSalesPerformance } from "react-icons/fc";
import { FaMoneyBillAlt, FaChartLine, FaUsers } from "react-icons/fa";
import { StateContext } from "../../contexts/SuperContextProvider";
import { useContext } from "react";
import { Header } from "../../components/Admin";
import { Loading } from "../../components/Admin";
import api from "../../api/api";

const DashBoard = () => {
  const { currentColor } = useContext(StateContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/api/super-admin/super-admin-stats`);
        setStats(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching stats:", err);
        setError("Failed to load dashboard data");
        setLoading(false);
      }
    };
    fetchStats();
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

  const revenueChangePercentage = stats?.monthlyGrowthRate || 0;
  const pcColor =
    revenueChangePercentage >= 0 ? "text-green-500" : "text-red-500";
  const percentageDisplay = `${
    revenueChangePercentage >= 0 ? "+" : ""
  }${revenueChangePercentage}%`;

  const dashboardCards = [
    {
      icon: <FcMoneyTransfer size={30} />,
      amount: `$${stats?.totalRevenue?.toLocaleString() || 0}`,
      percentage: "",
      pcColor: "text-green-500",
      title: "Total Revenue",
      description: "All-time revenue generated",
    },
    {
      icon: <FcSalesPerformance size={30} />,
      amount: `$${stats?.currentMonthRevenue?.toLocaleString() || 0}`,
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

  const packageData = [];
  if (stats?.bookingsByPackage) {
    Object.entries(stats.bookingsByPackage).forEach(([name, count]) => {
      packageData.push({ name, count });
    });
  }

  return (
    <div className="m-2 md:m-10 p-2 md:p-10 bg-white rounded-3xl shadow-lg h-[550px] overflow-hidden flex flex-col">
      {/* Header - Fixed height */}

      <div className="lg:pt-2 pt-20">
        <Header
          category="Dashboard"
          title="Metrics and analytics"
        />
      </div>

      {/* Main Content - Scrollable area */}
      <div className="flex-1 overflow-auto">
        {/* Top Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 min-w-[800px]">
          {dashboardCards.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md min-w-[250px]"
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

        {/* Bottom Content - Scrollable */}
        <div className="min-w-[800px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                      ${stats?.previousMonthRevenue?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Change
                    </p>
                    <p className={`text-lg font-medium ${pcColor}`}>
                      {percentageDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Current Month
                    </p>
                    <p className="text-2xl font-semibold dark:text-white">
                      ${stats?.currentMonthRevenue?.toLocaleString() || 0}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Growth Rate
                    </p>
                    <p className={`text-lg font-medium ${pcColor}`}>
                      {percentageDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Package Distribution */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-lg font-semibold mb-6 dark:text-white">
                Bookings by Package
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
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
