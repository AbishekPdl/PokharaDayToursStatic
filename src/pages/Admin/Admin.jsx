import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FiSettings } from "react-icons/fi";
import { Tooltip } from "react-tooltip";

import { Navbar, Sidebar, ThemeSettings } from "../../components/Admin";
import { DashBoard, Packages, Pie } from '.';
import { useStateContext } from "../../contexts/ContextProvider";
import '../../App.css';
import Activities from './Activities';
import Bookings from './Bookings';
import MyVendor from './MyVendor';
import VendorHotels from './VendorHotels';
import RoomTypes from '../Hotel/RoomTypes';
import AllRooms from '../Hotel/AllRooms';
import HotelBookings from './HotelBookings';
export const Admin = () => {
  const { activeMenu, themeSettings, setThemeSettings, handleClick, currentColor, currentMode } = useStateContext();

  return (
    <div className={currentMode === 'Dark' ? 'dark' : ''}>
      <BrowserRouter>
        <div className="flex relative dark:bg-main-dark-bg ">
          <div className="fixed right-4 bottom-4" style={{ zIndex: "1000" }}>
            <button
              type="button"
              className="text-3xl p-3 hover:drop-shadow-xl hover:bg-light-gray text-white"
              style={{ background: currentColor, borderRadius: "50%" }}
              onClick={() => setThemeSettings(true)}
              data-tooltip-id="settings-tooltip"
            >
              <FiSettings />
            </button>
            <Tooltip id="settings-tooltip" place="top" content="Settings" />
          </div>

          {activeMenu ? (
            <div className="w-56 fixed sidebar dark:bg-secondary-dark-bg bg-white">
              <Sidebar />
            </div>
          ) : (
            <div className="w-0 dark:bg-secondary-dark-bg">
              <Sidebar />
            </div>
          )}

          <div
            className={`dark:bg-main-dark-bg bg-main-bg min-h-screen w-full overflow-hidden
            ${activeMenu ? "md:ml-56" : "flex-2"}`}
          >
            <div className="fixed md:static bg-main-bg dark:bg-main-dark-bg navbar w-full">
              <Navbar />
            </div>

            <div onClick={() => handleClick("")}>
              {themeSettings && <ThemeSettings />}

              <Routes>
                {/* Dashboard */}
                <Route path="/" element={<DashBoard />} />
                <Route path="/dashboard" element={<DashBoard />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/packages" element={<Packages />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/my-vendor" element={<MyVendor />} />
                <Route path="/vendor-hotels" element={<VendorHotels />} />
                <Route path="/vendor-hotels-hotelroomtypes" element={<RoomTypes />} />
                <Route path="/vendor-addhotels-rooms" element={<AllRooms />} />
                <Route path="/hotel-booking" element={<HotelBookings />} />
                {/* Charts */}
                <Route path="/pie" element={<Pie />} />
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </div>
  );
};
