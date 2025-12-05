import React from 'react'
import { UseStateContext } from '../../Context/StateContext'
import Button from '../Button/Button'
import { MdDelete } from "react-icons/md";

function CartCard({title,category,price,image_url,onClick}) {
 const {mode} = UseStateContext()
   return (
     <div className={`md:max-w-200 p-3  ${mode == 'dark' ? 'text-white' : null} border-2 border-gray-300 rounded-lg hover:shadow-lg transition-all duration-200 relative`}>
         <div className='flex items-center gap-4 flex-col md:flex-row'>
             <div className='w-[100px] h-25 hover:scale-105 transition-all duration-150'>
                 <img src={image_url} alt="image" className='rounded-lg w-full h-full' />
             </div>
             <div className='mt-4 space-y-1'>
                 <div >
                     <h6 className='text-3xl font-bold'>{title}</h6>
                     <p>{category}</p>
                     <p className='text-lg'>Rs.{price}</p>
                 </div>
             </div>
         </div>
         <Button  label={<MdDelete/>} className='rounded-full bg-gray-300 absolute top-2 right-2' onClick={onClick}/>
     </div>
   )
}

export default CartCard