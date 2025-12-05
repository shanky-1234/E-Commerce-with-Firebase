import React from 'react'
import { IoIosSearch } from "react-icons/io";
import { UseStateContext } from '../../Context/StateContext';

function Filter({className=''}) {
  const {mode} = UseStateContext()

  return (
    <section className={`${className}`}>
        <div className={`${mode != 'dark' ? 'bg-red-100' : 'bg-gray-900 border-white border-1 text-white'} p-5 rounded-lg w-full`}>
            <div className='w-full relative text-black'>
            <input className=' p-3 px-6 border-2 w-full border-red-400 rounded-2xl bg-red-200 text-sm focus:outline-0' type="text" name="" id="" placeholder='search'/>
            <IoIosSearch className='absolute top-4.5 left-1.5' />
            </div>
            <div className='flex justify-between mt-3'>
                <h5>Filter</h5>
                <h6>Reset Filter</h6>
            </div>
            <div className='flex gap-2 mt-1.5 text-red-500'>
                <select name="products" id="products" className='bg-red-200 border-0 p-2 rounded-sm'>
                    <option value="jacket">Jackets</option>
                </select>
                <select name="" id="" className='bg-red-200 border-0 p-2 rounded-sm'>
                    <option value="1000">1000</option>
                </select>
            </div>
        </div>
    </section>
  )
}

export default Filter