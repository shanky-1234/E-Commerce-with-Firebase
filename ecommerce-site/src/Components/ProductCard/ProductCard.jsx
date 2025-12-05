import React from 'react'
import Button from '../Button/Button'
import { UseStateContext } from '../../Context/StateContext'
import { useDispatch } from 'react-redux'

function ProductCard({className,title,image,price,props,category,onClick}) {

  const {mode} = UseStateContext()
  return (
    <div className={`md:max-w-80 p-3  ${mode == 'dark' ? 'text-white bg-gray-900 ' : null} border-2 border-gray-300 rounded-lg hover:shadow-lg transition-all duration-200`}>
        <div>
            <div className='w-full h-50 hover:scale-105 transition-all duration-150'>
                <img src={image} alt="image" className='rounded-lg w-full h-full object-contain' />
            </div>
            <div className='mt-4 space-y-1'>
                <div>
                    <p className='text-sm text-gray-500 '>{category}</p>
                </div>
                <div>
                    <h6 className='text-2xl font-bold'>{title}</h6>
                </div>
                <div>
                    <p className='text-lg'>Rs. {price}</p>
                </div>
                <Button label='Add to Cart' className='bg-red-500 text-white rounded-sm w-full mt-2' onClick={onClick}/>
            </div>
        </div>
    </div>
  )
}

export default ProductCard