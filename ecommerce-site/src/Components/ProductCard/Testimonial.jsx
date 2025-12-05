import React from 'react'
import { UseStateContext } from '../../Context/StateContext'
import Button from '../Button/Button'

function Testimonial({name,review,position,image}) {
    const {mode} = UseStateContext()
    
  return (
    <div className={`md:max-w-80 p-3 min-h-96 ${mode == 'dark' ? 'text-white bg-gray-900 ' : null} border-2 border-gray-300 rounded-lg hover:shadow-lg transition-all duration-200`}>
            <div className='w-full flex flex-col justify-center'>
                <div className='w-25 h-25 rounded-full hover:scale-105 transition-all duration-150 m-auto'>
                    <img src={image} alt="image" className='rounded-full w-full h-full object-cover' />
                </div>
                <div className='mt-4 space-y-1 text-center'>
                <div>
                        <p className='text-[14px]'>{review}</p>
                    </div>
                    <div className='mt-5'>
                        <p className='text-[16px] font-bold'>{name.toUpperCase()}</p>
                        <p className='text-sm'>{position}</p>
                    </div>
                  
                </div>
            </div>
        </div>
  )
}

export default Testimonial