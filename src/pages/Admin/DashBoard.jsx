import {React, useEffect} from "react";
import { FcBullish } from "react-icons/fc";
import { FaMoneyBillAlt, FaChartLine, FaUsers } from "react-icons/fa";
import { Button } from "../../components/Admin";
import { StateContext } from "../../contexts/SuperContextProvider";
import { useContext } from "react";
import api from '../../api/api';
const DashBoard = () => {
  const {currentColor} = useContext(StateContext)
  
  // useEffect(()=>{{
  //   const fetchStats = async ()=>{
  //     const response = await api.get(`/api/super/admin/get-stats-vendor/${3}`);
  //     console.log(response);      
  //   }
  //   fetchStats();
  // }},[])

  const earningData = [
    {
      icon: <FaMoneyBillAlt size={30} />, // Increased icon size
      iconColor: "#3498db",
      iconBg: "#e6f2ff",
      amount: "$50,345",
      percentage: "+2.3%",
      pcColor: "green",
      title: "Total Sales",
      description: "Total revenue generated from all sales transactions.",
    },
    {
      icon: <FaChartLine size={30} />, // Increased icon size
      iconColor: "#e74c3c",
      iconBg: "#ffebeb",
      amount: "$12,560",
      percentage: "-1.5%",
      pcColor: "red",
      title: "Monthly Revenue",
      description: "Revenue earned this month compared to the previous month.",
    },
    {
      icon: <FaUsers size={30} />, // Increased icon size
      iconColor: "#2ecc71",
      iconBg: "#e6ffe6",
      amount: "4,567",
      percentage: "+5%",
      pcColor: "green",
      title: "New Customers",
      description: "Number of new users who joined the platform this month.",
    },
  ];

  return (
    <div className="mt-12">
    <div className="flex flex-wrap lg:flex-nowrap justify-center">
      {/* Earnings Card */}
      <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg h-44 rounded-xl w-full lg:w-80 p-8 pt-9 m-3 shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <p className="font-bold text-gray-400">Earnings</p>
            <p className="text-3xl font-semibold">$63,448.78</p>
          </div>
        </div>
        <div className="mt-6">
          <Button
            color="white"
            bgColor={currentColor}
            text="Download"
            borderRadius="10px"
            size="md"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="flex m-3 flex-wrap justify-center gap-4 items-center">
        {earningData.map((item) => (
          <div
            key={item.title}
            className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg md:w-56 p-6 pt-10 rounded-2xl shadow-md hover:shadow-xl transition duration-300 ease-in-out"
          >
            <button
              type="button"
              style={{ color: item.iconColor, backgroundColor: item.iconBg }}
              className="text-3xl opacity-0.9 rounded-full p-5 hover:drop-shadow-xl"
              title={item.description}
            >
              {item.icon}
            </button>

            <p className="mt-4">
              <span className="text-2xl font-semibold">{item.amount}</span>
              <span className={`text-sm text-${item.pcColor}-400 ml-2`}>
                {item.percentage}
              </span>
            </p>
            <p className="text-sm text-gray-500 mt-2">{item.title}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Revenue Updates Section */}
    <div className="flex gap-10 flex-wrap justify-center">
      <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg m-3 p-6 rounded-2xl md:w-780 shadow-lg">
        <div className="flex justify-between items-center">
          <p className="text-xl font-semibold">Revenue Updates</p>
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-2 text-gray-600 hover:drop-shadow-xl">
              <FcBullish size={25} />
              <span>Expense</span>
            </p>
            <p className="flex items-center gap-2 text-green-400 hover:drop-shadow-xl">
              <FcBullish size={25} />
              <span>Budget</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex gap-10 flex-wrap justify-center">
          <div className="border-r-2 border-gray-300 pr-10">
            <div>
              <p>
                <span className="text-3xl font-semibold">$93,438</span>
                <span className="p-1.5 hover:drop-shadow-xl cursor-pointer rounded-full text-white bg-green-400 ml-3 text-xs">
                  23%
                </span>
              </p>
              <p className="text-gray-500 mt-1">Budget</p>
            </div>

            <div className="mt-8">
              <p className="text-3xl font-semibold">$48,438</p>
              <p className="text-gray-500 mt-1">Expense</p>
            </div>

            <div className="mt-10">
              <Button
                color="white"
                bgColor={currentColor}
                text="Download Report"
                borderRadius="10px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  );
};

export default DashBoard;
