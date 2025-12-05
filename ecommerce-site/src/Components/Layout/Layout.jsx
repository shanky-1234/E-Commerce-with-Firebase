import React, { useEffect } from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { UseStateContext } from '../../Context/StateContext'

function Layout({children}) {

  return (
    <>
    <Navbar />
    
    {children}
    <Footer />
    </>
  )
}

export default Layout