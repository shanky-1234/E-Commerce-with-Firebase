import React from 'react'
import { UseStateContext } from '../../Context/StateContext'

function WhyChooseUs({icon,body,heading}) {
    const {mode} = UseStateContext()
  return (
    <div>
        <div className={`border-red-500 border-2 rounded-lg md:max-w-100 ${mode == 'dark' ? 'text-white' : null}  h-full p-5 px-20 text-center mt-6 flex justify-center`}>
            <div >
            <div className='flex justify-center w-full mx-auto  text-red-500'>
                {icon}
            </div>
            <div>
                <h3 className='text-lg font-bold'>{heading}</h3>
            </div>
            <div>
                <p className={mode == 'dark' ? 'text-white text-sm':'text-gray-500 text-sm'}>{body}</p>
            </div>
            </div>
        </div>
    </div>
  )
}
export default WhyChooseUs