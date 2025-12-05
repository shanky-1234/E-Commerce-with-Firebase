import React from 'react'
import { UseStateContext } from '../../Context/StateContext'
import { Dialog, DialogPanel, DialogTitle, DialogBackdrop} from '@headlessui/react'
import { useState } from 'react'

function ConfirmPopUp() {
  let [isOpen, setIsOpen] = useState(false)
   const {mode, productData,loading,editHandle, deleteProducts} = UseStateContext()
    
    function open() {
      console.log('hi')
      setIsOpen(true)
    }
  
    function close() {
      setIsOpen(false)
    }
  
    return (
      <>
         <div onClick={open} >
                                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                                                                </svg>
                                                            </div>
        <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
        <DialogBackdrop className="fixed inset-0 bg-black/50" />
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <DialogPanel
                transition
                className="w-full max-w-md rounded-xl border border-gray-300 bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
              >
                   
  
                <DialogTitle as="h4" className="font-bold text-lg">
                  Order Details
                </DialogTitle>
                <form className='mt-4 flex flex-col gap-4'>
                <div className='flex flex-col gap-1'>
                      <label htmlFor="name">Full Name</label>
                      <input type="text" name="name" id="name" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Name'/>
                      </div>
                      <div className='flex flex-col gap-1'>
                      <label htmlFor="phnumber">Phone Number</label>
                      <input type="tel" name="phnumber" id="phnumber" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Phone Number' maxLength={10}/>
                      </div>
                      <div className='flex flex-col gap-1'>
                      <label htmlFor="pin">PIN CODE</label>
                      <input type="password" name="pin" id="pin" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your PIN' maxLength={4} min={1} max={4}/>
                      </div>
                      <div className='flex flex-col gap-1'>
                      <label htmlFor="address">Enter Full Address</label>
                      <input type="text" name="address" id="address" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Delivery Address'/>
                      </div>
                </form>
                <div className="mt-4">
                <Button label='Confirm Payment' className='bg-red-500 text-white rounded-md w-full'/>
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      </>
    )
}

export default ConfirmPopUp