import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from "./pages/Home"
import Login from "./pages/Login";
import {SuperPanel} from './pages/SuperPanel'
import 'react-tooltip/dist/react-tooltip.css';
// import SuperAdmin from './pages/SuperAdmin';

function App() {

  return (
    <div className=''>

      {/* <BrowserRouter>
      <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
      </BrowserRouter> */}
      <SuperPanel/>
    </div>
  )
}

export default App
