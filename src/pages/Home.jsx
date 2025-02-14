import React from 'react'
import Topheader from '../components/Topheader.jsx'
import Travel from './Travel.jsx'
import Footer from '../components/Footer.jsx'
import "../assets/css/login.css"
import "../assets/css/style.css"
import Gototop from '../components/Gototop.jsx'
import MainpageWrapper from '../components/MainpageWrapper.jsx'

function Home() {
  return (
    <MainpageWrapper>
    {/* <Topheader/> */}
    <Travel/>
    {/* <Footer/>
    <Gototop/> */}
    </MainpageWrapper>
  )
}

export default Home
