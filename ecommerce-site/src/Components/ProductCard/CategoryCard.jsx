import React from 'react'
import { UseStateContext } from '../../Context/StateContext'

function CategoryCard() {
 const {mode} = UseStateContext()
  return (
    <div className={`md:max-w-90 p-3  ${mode == 'dark' ? 'text-white' : null} border-2 border-gray-300 rounded-lg hover:shadow-lg transition-all duration-200`}>
        <div>
            <div className='w-full h-50 hover:scale-105 transition-all duration-150'>
                <img src="https://dummyimage.com/720x400/ededed/ebebeb.png" alt="image" className='rounded-lg w-full h-full' />
            </div>
            <div className='mt-4 space-y-1'>
                <div >
                    <h6 className='text-2xl font-bold'>Title</h6>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CategoryCard