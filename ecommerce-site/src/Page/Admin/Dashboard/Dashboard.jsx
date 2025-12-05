import React, { useState } from 'react'
import Layout from '../../../Components/Layout/Layout'
import Stats from '../../../Components/Admin/Stats'
import { GiClothes } from "react-icons/gi";
import { BiSolidPackage } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { RiLuggageCartFill } from "react-icons/ri";
import { UseStateContext } from '../../../Context/StateContext';
import { BsFillCartCheckFill } from "react-icons/bs";
import { FaUserAlt } from "react-icons/fa";
import Button from '../../../Components/Button/Button';
import { FaPlus } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import Loading from '../../../Components/Loader/Loading';
import { Dialog, DialogPanel, DialogTitle, DialogBackdrop} from '@headlessui/react'


function Dashboard() {
    const navigate = useNavigate()
  const {mode, productData,loading,editHandle, deleteProducts} = UseStateContext()
  console.log(productData)
  const [tab, setTab] = useState(1)

  let [isOpen, setIsOpen] = useState(false)

  function open() {
    console.log('hi')
    setIsOpen(true)
  }

  function close() {
    setIsOpen(false)
  }
//   function closeModal() {
//       setIsOpen(false)
//   }

//   function openModal() {
//       setIsOpen(true)
//   }
  return (
    <Layout>
      <section className='mt-12 px-10 md:px-20'>
        <div className='flex w-full flex-wrap gap-4 flex-col md:flex-row md:justify-between '>
        <Stats icon={<GiClothes size={50}/>} number='20' description='Total Products'/>
        <Stats icon={<BiSolidPackage size={50}/>} number='20' description='Total Products'/>
        <Stats icon={<FaUser size={50}/>} number='20' description='Total Products'/>
        <Stats icon={<GiClothes size={50}/>} number='20' description='Total Products'/>
        </div>
        <div className='mt-12 max-w-full flex-wrap flex justify-center gap-5'>
          <div className='flex items-center gap-2 border-2 border-red-500 p-3 rounded-2xl cursor-pointer' onClick={()=>setTab(1)}>
            <RiLuggageCartFill size={30} />
            <h3 className='text-xl font-semibold'>Products</h3>
          </div>
          <div className='flex items-center gap-2 border-2 border-red-500 p-3 rounded-2xl cursor-pointer' onClick={()=>setTab(2)}>
            <BsFillCartCheckFill size={30}/>
            <h3 className='text-xl font-semibold'>Order</h3>
          </div>
          <div className='flex items-center gap-2 border-2 border-red-500 p-3 rounded-2xl cursor-pointer' onClick={()=>setTab(3)}>
            <FaUserAlt size={30}/>
            <h3 className='text-xl font-semibold'>User</h3>
          </div>
        </div>

        {tab == 1 ?<div>
          <h2 className='text-center mt-12 font-bold text-2xl'>Products</h2>
          <div>
            <div className='flex justify-self-end'>
              <Button label={<><FaPlus /> Add Products</> } className='bg-red-500 rounded-sm flex items-center text-white gap-2 ' onClick={()=>navigate('/addproducts')}/>
            </div>
          <div className="relative overflow-x-auto mt-8 ">
                                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400  ">
                                        <thead className="text-xs p-5 text-black uppercase bg-red-200 " style={{ backgroundColor: mode === 'dark' ? 'rgb(46 49 55)' : '', color: mode === 'dark' ? 'white' : '', }} >
                                            <tr>
                                                <th scope="col" className="px-6 py-3">
                                                    S.No
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Image
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Title
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Price
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Category
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Date
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Action
                                                </th>
                                            </tr>
                                        </thead>
                                        {loading ? <Loading /> : null}
                                       
                                                <tbody className=''>
                                                {productData?.map((products,index) =>{
                                            const {productTitle,image_url,price,category,date} = products
                                            return (
                                            <tr key={index} className="bg-red-100 border-b  dark:border-gray-700" style={{ backgroundColor: mode === 'dark' ? 'rgb(46 49 55)' : '', color: mode === 'dark' ? 'white' : '', }} >
                                                <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                    {index}
                                                </td>
                                                <th scope="row" className="px-6 py-4 font-medium text-black whitespace-nowrap">
                                                    <img className='w-16' src={image_url} alt="img" />
                                                </th>
                                                <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                    {productTitle}
                                                </td>
                                                <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                   Rs.{price}
                                                </td>
                                                <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                    {category}
                                                </td>
                                                <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                    {date}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className=" flex gap-2">
                                                        <div className=" flex gap-2 cursor-pointer text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                            <div onClick={open} >
                                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                                </svg>
                                                                 <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
                                                                      <DialogBackdrop className="fixed inset-0 bg-black/50" />
                                                                        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                                                                          <div className="flex min-h-full items-center justify-center p-4">
                                                                            <DialogPanel
                                                                              transition
                                                                              className="w-full max-w-md rounded-xl border border-gray-300 bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
                                                                            >
                                                                
                                                                              <DialogTitle as="h4" className="font-bold text-lg">
                                                                               Confirm Deletion ?
                                                                              </DialogTitle>
                                                                              <div className="mt-4 flex gap-6">
                                                                              <Button label='Confirm Delete' className='bg-red-500 text-white rounded-md w-full' onClick={()=>deleteProducts(products)}/>
                                                                              <Button label='Cancel' className='bg-red-500 text-white rounded-md w-full' onClick={close}/>
                                                                              </div>
                                                                            </DialogPanel>
                                                                          </div>
                                                                        </div>
                                                                      </Dialog>
                                                            </div>
                                                            <Link to='/updateproducts'>
                                                            <div onClick={() => editHandle(products)} >
                                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                                                </svg>
                                                            </div>
                                                            </Link>
                                                          
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                        </tbody>
                                      
                                    </table>

                                </div>
                            </div>
          </div>:null}
          {tab ==2 ?<div>
          <h2 className='text-center mt-12 font-bold text-2xl'>Order Details</h2>
          <div>
          <table className="mt-8 w-full text-sm text-left text-gray-500 dark:text-gray-400" >
                                            <thead  className="text-xs text-black uppercase bg-gray-200 " style={{ backgroundColor: mode === 'dark' ? 'rgb(46 49 55)' : '', color: mode === 'dark' ? 'white' : '', }} >
                                                <tr>
                                                    <th scope="col" className="px-6 py-3">
                                                        Payment Id
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Image
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Title
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Price
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Category
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Name
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Address
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Pincode
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Phone Number
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Email
                                                    </th>
                                                    <th scope="col" className="px-6 py-3">
                                                        Date
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                               
                                                        <tr className="bg-gray-50 border-b  dark:border-gray-700" style={{ backgroundColor: mode === 'dark' ? 'rgb(46 49 55)' : '', color: mode === 'dark' ? 'white' : '', }} >
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                               3393939
                                                            </td>
                                                            <th scope="row" className="px-6 py-4 font-medium text-black whitespace-nowrap">
                                                                <img className='w-16' src="https://dummyimage.com/720x400" alt="img" />
                                                            </th>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                Title
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                ₹100
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                pots
                                                            </td>
                                                          
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                name
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                india
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                82828
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                               929929929929
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                                kkakka@gmail.com
                                                            </td>
                                                            <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                               12 Aug 2019
                                                            </td>

                                                        </tr>
                                                
                                            </tbody>
                                        </table>
          </div>
         
          </div>:null}
          {tab == 3 ? <div>
          <h2 className='text-center mt-12 font-bold text-2xl'>User Details</h2>
          <div>
          <table className="mt-8 w-full text-sm text-left text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-black uppercase bg-gray-200 " style={{ backgroundColor: mode === 'dark' ? 'rgb(46 49 55)' : '', color: mode === 'dark' ? 'white' : '', }} >
                                        <tr>
                                            <th scope="col" className="px-6 py-3">
                                                S.No
                                            </th>

                                            <th scope="col" className="px-6 py-3">
                                                Name
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Address
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Pincode
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Phone Number
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Email
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Date
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                      
                                                <tr className="bg-gray-50 border-b  dark:border-gray-700" style={{ backgroundColor: mode === 'dark' ? 'rgb(46 49 55)' : '', color: mode === 'dark' ? 'white' : '', }} >
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                        1.
                                                    </td>
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                        Name
                                                    </td>
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                        Address
                                                    </td>
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                        181919
                                                    </td>
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                        1991818818
                                                    </td>
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                       kkk@gmail.com
                                                    </td>
                                                    <td className="px-6 py-4 text-black " style={{ color: mode === 'dark' ? 'white' : '' }}>
                                                        12 Aug 2019
                                                    </td>

                                                </tr>
                                    </tbody>
                                </table>
          </div>
          </div>:null}
      </section>
    </Layout>
  )
}

export default Dashboard