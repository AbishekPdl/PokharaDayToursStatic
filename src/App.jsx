import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./pages/Home"
import Login from "./pages/Login";
import 'react-tooltip/dist/react-tooltip.css';
import SinglePackages from './pages/SinglePackages';
import BookingForm from './components/BookingForm';
import Allpackage from './pages/Allpackage';
import Allactivities from './pages/Allactivities';
import SingleActivity from './pages/SingleActivity';
import {SuperPanel} from "./pages/SuperPanel"
import PaymentSuccess from './components/PaymentSuccess';
import MainContextProvide from './contexts/MainContextProvide';
function App() {

  return (
    <MainContextProvide>

      <BrowserRouter>
      <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/all-activities/:id" element={<SingleActivity/>} />
        <Route path="/all-activities" element={<Allactivities/>}/>
        <Route path="/all-packages/:id" element={<SinglePackages/>} />
        <Route path="/all-packages" element={<Allpackage/>}/>
        <Route path="/booking-form" element={<BookingForm/>}/>
        <Route path="/paymentsuccess" element={<PaymentSuccess/>}/>
      </Routes>
      </BrowserRouter>
{/*       
      <SuperPanel/> */}
    </MainContextProvide>
  )
}

export default App
