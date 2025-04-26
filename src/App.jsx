import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "react-tooltip/dist/react-tooltip.css";
import SinglePackages from "./pages/SinglePackages";
import BookingForm from "./components/BookingForm";
import Allpackage from "./pages/Allpackage";
import Allactivities from "./pages/Allactivities";
import SingleActivity from "./pages/SingleActivity";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentFailure from "./components/PaymentFailure";
import Hotel from "./pages/Hotel/Hotel";
import SingleHotelDetails from "./pages/Hotel/SingleHotelDetails";
import Login from "./pages/Admin/Login";
import SuperContextProvider from "./contexts/SuperContextProvider";
import Unauthorized from "./pages/Unauthorized";
import { DashBoard, Packages } from "./pages/Admin";
import Activities from "./pages/Admin/Activities";
import Bookings from "./pages/Admin/Bookings";
import MyVendor from "./pages/Admin/MyVendor";
import RoomTypes from "./pages/Hotel/RoomTypes";
import AllRooms from "./pages/Hotel/AllRooms";
import HotelBookings from "./pages/Admin/HotelBookings";
import VendorHotels from "./pages/Admin/VendorHotels";
import AdminWrapper from "./components/Admin/AdminWrapper";
import PrivateRoot from "./components/PrivateRoot";
import ReverseAuth from "./pages/Admin/ReverseAuth";
import { UserProfile } from "./components/Admin";
import PageNotFound from "./pages/PageNotFound";
import AboutUs from "./pages/AboutUs";
function App() {
  return (
    <SuperContextProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/all-activities/:id" element={<SingleActivity />} />
          <Route path="/all-activities" element={<Allactivities />} />
          <Route path="/all-packages/:id" element={<SinglePackages />} />
          <Route path="/all-packages" element={<Allpackage />} />
          <Route path="/booking-form" element={<BookingForm />} />
          <Route path="/paymentsuccess" element={<PaymentSuccess />} />
          <Route path="/paymentfailure" element={<PaymentFailure />} />
          <Route path="/hotel/" element={<Hotel />} />
          <Route path="/hotel/:name" element={<SingleHotelDetails />} />
          <Route path="/about-us" element={<AboutUs/>} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          <Route
            path="/admin/login"
            element={
              <ReverseAuth>
                <Login />
              </ReverseAuth>
            }
          />

          {/* Admin and super routes with AdminWrapper */}
          <Route element={<PrivateRoot roles={["admin", "super-admin"]} />}>
            <Route
              path="/admin"
              element={
                <AdminWrapper>
                  <DashBoard />
                </AdminWrapper>
              }
            />
            <Route
              path="/admin/vendor-hotels"
              element={
                <AdminWrapper>
                  <VendorHotels />
                </AdminWrapper>
              }
            />

            <Route
              path="/admin/hotel-booking"
              element={
                <AdminWrapper>
                  <HotelBookings />
                </AdminWrapper>
              }
            />
            <Route
              path="/admin/profile"
              element={
                <AdminWrapper>
                  <UserProfile />
                </AdminWrapper>
              }
            />
          </Route>

          {/* Admin and super routes with AdminWrapper */}
          <Route element={<PrivateRoot roles={["super-admin"]} />}>
            <Route
              path="/admin/bookings"
              element={
                <AdminWrapper>
                  <Bookings />
                </AdminWrapper>
              }
            />
            <Route
              path="/admin/packages"
              element={
                <AdminWrapper>
                  <Packages />
                </AdminWrapper>
              }
            />
            <Route
              path="/admin/activities"
              element={
                <AdminWrapper>
                  <Activities />
                </AdminWrapper>
              }
            />
            <Route
              path="/admin/my-vendor"
              element={
                <AdminWrapper>
                  <MyVendor />
                </AdminWrapper>
              }
            />
          </Route>

          <Route element={<PrivateRoot roles={["admin"]} />}>
            <Route
              path="/admin/vendor-hotels/hotelRoomtypes"
              element={
                <AdminWrapper>
                  <RoomTypes />
                </AdminWrapper>
              }
            />
            <Route
              path="/admin/vendor-add/hotels-rooms"
              element={
                <AdminWrapper>
                  <AllRooms />
                </AdminWrapper>
              }
            />
          </Route>
          {/* Catch-All Route for Unmatched Paths */}
          <Route path="*" element={<PageNotFound/>} />
        </Routes>
      </BrowserRouter>
    </SuperContextProvider>
  );
}

export default App;
