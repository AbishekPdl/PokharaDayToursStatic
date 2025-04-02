import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { MdDashboard, MdOutlineCancel } from "react-icons/md";
import { AiOutlinePieChart } from "react-icons/ai";
import {
  FaBus,
  FaHotel,
  FaBox,
  FaUser,
  FaChevronDown,
  FaListAlt,
  FaPlusSquare,
} from "react-icons/fa";
import SuperContextProvider, {
  StateContext,
} from "../../contexts/SuperContextProvider";
import { useContext } from "react";
const Sidebar = () => {
  const { activeMenu, setActiveMenu, screenSize, currentColor } =
    useContext(StateContext);
  const [showVendor, setShowVendor] = useState(false);
  const [showBookings, setBookings] = useState(false);
  const [showPackage, setPackage] = useState(false);
  const [showHotels, setShowHotels] = useState(false);
  const [showBus, setShowBus] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const getUser = localStorage.getItem("user");
  const user = JSON.parse(getUser);
  const userRole = user?.role;

  const handleCloseSideBar = () => {
    if (activeMenu && screenSize <= 900) setActiveMenu(false);
  };

  const activeLink =
    "flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-white text-md m-2";
  const normalLink =
    "hover:ease-in hover:scale-x-110 duration-150 flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-md text-gray-700 dark:text-gray-200 dark:hover:text-black hover:bg-light-gray m-2";

  // console.log(showVendor);

  return (
    <div className="ml-3 h-screen md:overflow-hidden overflow-auto md:hover:overflow-auto pb-10">
      {activeMenu && (
        <>
          {/* Sidebar Header */}
          <div className="flex justify-between items-center">
            <Link
              to="/"
              onClick={handleCloseSideBar}
              className="items-center gap-3 ml-3 mt-4 flex text-xl font-extrabold tracking-tight dark:text-white text-slate-900"
            >
              <span className="text-2xl font-extrabold text-blue-700 tracking-wide leading-tight uppercase transition-all duration-300 ease-in-out hover:text-blue-500 font-[Poppins]">
                Pokhara Day <br />{" "}
                <span className="text-orange-500">Tours and Travels</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setActiveMenu((prevActiveMenu) => !prevActiveMenu)}
              className="text-xl rounded-full p-3 hover:bg-light-gray mt-4 block md:hidden"
            >
              <MdOutlineCancel />
            </button>
          </div>

          {/* Dashboard Section */}
          <div className="mt-10">
            <p className="text-gray-400 m-3 mt-4 uppercase">Dashboard</p>
            <NavLink
              to="/admin"
              end
              onClick={handleCloseSideBar}
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
              style={({ isActive }) => ({
                backgroundColor: isActive ? currentColor : "",
              })}
            >
              <MdDashboard />
              <span>Dashboard</span>
            </NavLink>
          </div>

          <div className={`${userRole === "admin" ? "hidden" : ""}`}>
            <div
              className="flex justify-between w-full items-center pr-2"
              onClick={() => setShowVendor((prev) => !prev)}
            >
              <p className="text-gray-400 m-3 mt-4 uppercase">Manage Vendors</p>
              <FaChevronDown
                className={`${
                  showVendor ? "text-orange-700 " : "rotate-180 text-gray-400"
                } transition-all duration-500 text-xl `}
              />
            </div>
            <div
              className={`w-full ${
                showVendor ? "max-h-[300px]" : "max-h-0"
              } overflow-hidden transition-all duration-500`}
            >
              <NavLink
                to="/admin/my-vendor"
                onClick={handleCloseSideBar}
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaUser />
                <span>My Vendor</span>
              </NavLink>
            </div>
          </div>

          {/* Bookings Section */}
          <div>
            <div
              className="flex justify-between w-full items-center pr-2"
              onClick={() => setBookings((prev) => !prev)}
            >
              <p className="text-gray-400 m-3 mt-4 uppercase">Bookings</p>
              <FaChevronDown
                className={`${
                  showBookings ? "text-orange-700 " : "rotate-180 text-gray-400"
                } transition-all duration-500 text-xl `}
              />
            </div>

            <div
              className={`w-full ${
                showBookings ? "max-h-[300px]" : "max-h-0"
              } overflow-hidden transition-all duration-500`}
            >
              {/* <NavLink
                to="/bus-booking"
                onClick={handleCloseSideBar}
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaBus />
                <span>Bus Booking</span>
              </NavLink> */}

              <NavLink
                to="/admin/hotel-booking"
                onClick={handleCloseSideBar}
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaHotel />
                <span>Hotel Booking</span>
              </NavLink>

              {userRole === "super-admin" && (
                <NavLink
                  to="/admin/bookings"
                  onClick={handleCloseSideBar}
                  className={({ isActive }) =>
                    isActive ? activeLink : normalLink
                  }
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? currentColor : "",
                  })}
                  data-tooltip-id="package-booking-tooltip"
                  data-tooltip-content="Package Booking"
                >
                  <FaBox />
                  <span>Package Bookings</span>
                </NavLink>
              )}
            </div>
          </div>

          {/* My Packages Section */}
          <div className={`${userRole === "admin" ? "hidden" : ""}`}>
            <div
              className="flex justify-between w-full items-center pr-2"
              onClick={() => setPackage((prev) => !prev)}
            >
              <p className="text-gray-400 m-3 mt-4 uppercase">Packages</p>
              <FaChevronDown
                className={`${
                  showPackage ? "text-orange-700 " : "rotate-180 text-gray-400"
                } transition-all duration-500 text-xl `}
              />
            </div>

            <div
              className={`w-full ${
                showPackage ? "max-h-[300px]" : "max-h-0"
              } overflow-hidden transition-all duration-500`}
            >
              <NavLink
                to="/admin/packages"
                onClick={handleCloseSideBar}
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaBox />
                <span>Packages</span>
              </NavLink>
              <NavLink
                to="/admin/activities"
                onClick={handleCloseSideBar}
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaBox />
                <span>Activities</span>
              </NavLink>
            </div>
          </div>

          {/* Hotels section */}
          <div>
            <div
              className="flex justify-between w-full items-center pr-2"
              onClick={() => setShowHotels((prev) => !prev)}
            >
              <p className="text-gray-400 m-3 mt-4 uppercase">Hotels</p>
              <FaChevronDown
                className={`${
                  showHotels ? "text-orange-700 " : "rotate-180 text-gray-400"
                } transition-all duration-500 text-xl `}
              />
            </div>

            <div
              className={`w-full ${
                showHotels ? "max-h-[300px]" : "max-h-0"
              } overflow-hidden transition-all duration-500`}
            >
              <NavLink
                to="/admin/vendor-hotels"
                onClick={handleCloseSideBar}
                end
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaHotel />
                <span>Hotel</span>
              </NavLink>

              <div className={`${userRole === "admin" ? "" : "hidden"}`}>
                <NavLink
                  to="/admin/vendor-hotels/hotelRoomtypes"
                  end
                  onClick={handleCloseSideBar}
                  className={({ isActive }) =>
                    isActive ? activeLink : normalLink
                  }
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? currentColor : "",
                  })}
                >
                  <FaListAlt /> {/* Icon for Add Room Types */}
                  <span>Add Room Types</span>
                </NavLink>

                <NavLink
                  to="/admin/vendor-add/hotels-rooms"
                  onClick={handleCloseSideBar}
                  end
                  className={({ isActive }) =>
                    isActive ? activeLink : normalLink
                  }
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? currentColor : "",
                  })}
                >
                  <FaPlusSquare /> {/* Icon for Add Rooms */}
                  <span>Add Room</span>
                </NavLink>
              </div>


            </div>
          </div>

          {/* Profile section */}
          <div>
            <div
              className="flex justify-between w-full items-center pr-2"
              onClick={() => setShowProfile((prev) => !prev)}
            >
              <p className="text-gray-400 m-3 mt-4 uppercase">Profile</p>
              <FaChevronDown
                className={`${
                  showProfile ? "text-orange-700 " : "rotate-180 text-gray-400"
                } transition-all duration-500 text-xl `}
              />
            </div>

            <div
              className={`w-full ${
                showProfile ? "max-h-[300px]" : "max-h-0"
              } overflow-hidden transition-all duration-500`}
            >
              <NavLink
                to="/admin/profile"
                onClick={handleCloseSideBar}
                end
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
              >
                <FaHotel />
                <span>Details</span>
              </NavLink>

            </div>
          </div>

          {/* bus */}
          {/* <div>
            <div
              className="flex justify-between w-full items-center pr-2"
              onClick={() => setShowBus((prev) => !prev)}
            >
              <p className="text-gray-400 m-3 mt-4 uppercase">Bus</p>
              <FaChevronDown
                className={`${
                  showBus ? "text-orange-700 " : "rotate-180 text-gray-400"
                } transition-all duration-500 text-xl `}
              />
            </div>

            <div
              className={`w-full ${
                showBus ? "max-h-[300px]" : "max-h-0"
              } overflow-hidden transition-all duration-500`}
            >
              <NavLink
                to="/bus-packages"
                onClick={handleCloseSideBar}
                className={({ isActive }) =>
                  isActive ? activeLink : normalLink
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? currentColor : "",
                })}
                data-tooltip-id="bus-packages-tooltip"
                data-tooltip-content="Bus Packages"
              >
                <FaBus />
                <span>Bus</span>
              </NavLink>
            </div>
          </div> */}


        </>
      )}
    </div>
  );
};

export default Sidebar;
