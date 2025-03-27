import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./pages/Home"
import 'react-tooltip/dist/react-tooltip.css';
import SinglePackages from './pages/SinglePackages';
import BookingForm from './components/BookingForm';
import Allpackage from './pages/Allpackage';
import Allactivities from './pages/Allactivities';
import SingleActivity from './pages/SingleActivity';
import {SuperPanel} from "./pages/SuperPanel"
import PaymentSuccess from './components/PaymentSuccess';
import MainContextProvide from './contexts/MainContextProvide';
import PaymentFailure from './components/PaymentFailure';
import Hotel from "./pages/Hotel/Hotel"
import SingleHotelDetails from './pages/Hotel/SingleHotelDetails';
import Login from './pages/Admin/Login';
function App() {
  const showSuperPanel = !location.pathname.startsWith('/admin/login');
  return (
    <>
    <MainContextProvide>
      <BrowserRouter>
      <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route path="/all-activities/:id" element={<SingleActivity/>} />
        <Route path="/all-activities" element={<Allactivities/>}/>
        <Route path="/all-packages/:id" element={<SinglePackages/>} />
        <Route path="/all-packages" element={<Allpackage/>}/>
        <Route path="/booking-form" element={<BookingForm/>}/>
        <Route path="/paymentsuccess" element={<PaymentSuccess/>}/>
        <Route path="/paymentfailure" element={<PaymentFailure/>}/>
        <Route path="/hotel/" element={<Hotel/>}/>
        <Route path="/hotel/:name" element={<SingleHotelDetails/>}/>
        <Route path="/admin/login" element={<Login/>}/>
      </Routes>
      </BrowserRouter>
    </MainContextProvide>
    {showSuperPanel && <SuperPanel />}
  </>

  )
}

export default App






