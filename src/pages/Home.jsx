import React from 'react'
import Topheader from '../components/Topheader.jsx'
import Travel from './Travel.jsx'
import Footer from '../components/Footer.jsx'
import "../assets/css/login.css"
import "../assets/css/style.css"
import Gototop from '../components/Gototop.jsx'


function Home() {
  return (
    <div>
    <Topheader/>
    <Travel/>
    <Footer/>
    <Gototop/>
    </div>
  )
}

export default Home
