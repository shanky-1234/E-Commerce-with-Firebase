import React from 'react'
import { UseStateContext } from '../../Context/StateContext'

function Stats({icon,number,description}) {
  const {mode} = UseStateContext()
  return (
    <div>
    <div className={`border-red-500 border-2 rounded-lg md:max-w-80 ${mode == 'dark' ? 'text-white' : null}  h-full p-5 px-20 text-center mt-6 flex justify-center shadow-xl`}>
        <div >
        <div className='flex justify-center w-full mx-auto items-center text-red-500'>
            {icon}
        </div>
        <div>
            <h3 className='mt-2 text-4xl font-bold'>{number}</h3>
        </div>
        <div>
            <p className={mode == 'dark' ? 'text-white text-sm':'text-gray-500 text-sm'}>{description}</p>
        </div>
        </div>
    </div>
</div>
  )
}

export default Stats