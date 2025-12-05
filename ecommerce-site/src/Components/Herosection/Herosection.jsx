import React from 'react'
import Button from '../Button/Button'

function Herosection({className=''}) {
  return (
    <main className={className}>
        <div className=' bg-gradient-to-r from-red-500 to-orange-500 w-full rounded-2xl'>
          <div className='text-center lg:text-left md:ml-8 flex lg:flex-row flex-col pt-10  justify-center lg:justify-between items-center space-y-12'>
            {/* Left Section */}
            <div>
        <h1 className='font-[800] text-white text-4xl sm:text-5xl md:text-6xl leading-14 md:leading-16'>
            Your Goto Shop For <br />Sports Wear</h1>
            <p className='text-white mt-3 text-lg'>Explore our authentic and brading sports wears</p>
            <Button label='Explore' className='bg-white text-red-500 mt-6 rounded-lg '/>
            </div>

            {/* Right Section */}
            <div className='md:max-w-60 w-40 md:mr-auto md:ml-auto '>
              <img src="/heroimage.png" alt="heroimage" className='w-full h-full'/>
            </div>

            </div>

    </div>
    </main>
  )
}

export default Herosection