import React from 'react'
import logo from '/logo.svg'
import darklogo from '/logodarkmode.svg'
import { UseStateContext } from '../../Context/StateContext'

function Footer() {
  const {mode} = UseStateContext()
  return (
    <footer className={`mt-12 px-10 md:px-20 py-12 text-white ${mode == 'dark' ? 'bg-gray-900':' bg-gradient-to-r from-red-500 to-orange-500'}`}>
      <div className=' container w-full flex flex-wrap md:flex-row flex-col gap-4 text-center md:text-left justify-center md:justify-between'>
        
          <div className='space-y-3'>
          <h4 className='font-bold text-lg'>
            Categories
          </h4>
            <ul>
              <li>Home</li>
              <li>Order</li>
              <li>Local For Vocal</li>
              <li>Cart</li>
            </ul>
          </div>

          <div className='space-y-3'>
          <h4 className='font-bold text-lg'>
            Customer Service
          </h4>
            <ul>
              <li>Return Policy</li>
              <li>About</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className='space-y-3'>
          <h4 className='font-bold text-lg'>
            Service
          </h4>
            <ul>
              <li>Privacy</li>
            </ul>
          </div>
           <div>
                      <img src={mode== 'dark' ? darklogo : logo} alt="logo" width={150} height={32} className={`m-auto ${mode == 'dark' ? '' :'grayscale-100' }`} />
                      </div>
        </div>
      
    </footer>
  )
}

export default Footer