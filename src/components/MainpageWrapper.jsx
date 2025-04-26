import React from 'react'
import Topheader from './Topheader'
import Footer from './Footer'
import Gototop from './Gototop'
import { motion, useScroll } from "framer-motion";


export default function MainpageWrapper({children}) {
    const { scrollYProgress } = useScroll();
  return (
    <div>
      <Topheader/>
      <motion.div
            style={{ scaleX: scrollYProgress }}
            className="w-full h-2 bg-blue-600 mx-auto rounded-full fixed top-0 left-0 z-50 "
          ></motion.div>
      {children}
      <Footer/>
      <Gototop/>
    </div>
  )
}
