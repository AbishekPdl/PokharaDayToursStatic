import React from 'react'
import Topheader from '../components/Topheader'
import Travel from './travel'
import Footer from '../components/Footer'
import "../assets/css/style.css"
import "../assets/css/login.css"
import Gototop from '../components/Gototop.js'


function Home() {
  return (
    <>
    <Topheader/>
    <Travel/>
    <Footer/>
    <Gototop/>
    </>
  )
}

export default Home
