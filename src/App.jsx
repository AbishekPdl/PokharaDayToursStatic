import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./pages/Home"
import Login from "./pages/Login";
import {SuperPanel} from './pages/SuperPanel'
import 'react-tooltip/dist/react-tooltip.css';
import SinglePage from './pages/SinglePage';
import BookingForm from './pages/BookingForm';
function App() {

  return (
    <div className=''>

      {/* <BrowserRouter>
      <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
      </BrowserRouter> */}


      {/* <SuperPanel/> */}

      {/* <SinglePage/> */}

      <BookingForm/>
    </div>
  )
}

export default App
