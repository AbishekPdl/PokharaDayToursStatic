import React from 'react'
import Topheader from './Topheader'
import Footer from './Footer'
import Gototop from './Gototop'

export default function MainpageWrapper({children}) {
  return (
    <div>
      <Topheader/>
      {children}
      <Footer/>
      <Gototop/>
    </div>
  )
}
