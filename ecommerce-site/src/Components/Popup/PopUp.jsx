import { Dialog, DialogPanel, DialogTitle, DialogBackdrop} from '@headlessui/react'
import { useState } from 'react'
import Button from '../Button/Button'
import { toast } from 'react-toastify'
import { useSelector } from 'react-redux'
import { addDoc, collection } from 'firebase/firestore'
import { fireDB } from '../../Firebase/Firebase'

export default function PopUp() {
  let [isOpen, setIsOpen] = useState(false)
  const stateCart = useSelector((state)=>state.cart)


  function open() {
    console.log('hi')
    setIsOpen(true)
  }

  function close() {
    setIsOpen(false)
  }



 
  
  return (
    <>
       <Button label='Confirm Payment' className='bg-red-500 rounded-md w-full text-white mt-4' onClick={open} />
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
                    <input type="text" name="name" id="name" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Name' required/>
                    </div>
                    <div className='flex flex-col gap-1'>
                    <label htmlFor="phnumber">Phone Number</label>
                    <input type="tel" name="phnumber" id="phnumber" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Phone Number' maxLength={10} required/>
                    </div>
                    <div className='flex flex-col gap-1'>
                    <label htmlFor="pin">PIN CODE</label>
                    <input type="password" name="pin" id="pin" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your PIN' maxLength={4} min={1} max={4} required/>
                    </div>
                    <div className='flex flex-col gap-1'>
                    <label htmlFor="address">Enter Full Address</label>
                    <input type="text" name="address" id="address" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Delivery Address' required/>
                    </div>
              </form>
              <div className="mt-4">
              <Button label='Confirm Payment' className='bg-red-500 text-white rounded-md w-full'/>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
      <Modal>
        
      </Modal>
      
    </>
  )
}