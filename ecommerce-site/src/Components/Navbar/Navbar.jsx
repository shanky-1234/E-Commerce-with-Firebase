import React, { useEffect, useState } from 'react'
import logo from '/logo.svg'
import darkLogo from '/logodarkmode.svg'
import { Link, useNavigate } from 'react-router-dom'
import { MdLightMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";
import { UseStateContext } from '../../Context/StateContext';
import { IoCart } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { Transition } from '@headlessui/react'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import Button from '../Button/Button';
import { useSelector } from 'react-redux';


function Navbar() {
  const navigate = useNavigate()
  const cartItems = useSelector((state)=>state.cart)
  const user = JSON.parse(localStorage.getItem('user'))

  const {mode, toggleMode,users} = UseStateContext() 
  const [hamburger, setHamburger] = useState(false)  
  const [usersData,setUsersData] = useState(null)
  useEffect(()=>{
    if(users && user?.user?.email){
      const filteredUser = users.find((userDatas)=>userDatas.email === user.user.email)
       if(filteredUser && filteredUser.email !== usersData?.email){
        setUsersData(filteredUser)
       }
 
    }

  },[users, user])
  console.log(usersData)
  const navLink = [{
    name:'Home',
    url:'/'
  },{
    name:'Products',
    url:'/allproduct'
  },{
    name:'Order',
    url:'/order'
  },{
    name:'Admin',
    url:'/dashboard',
    isAdmin:true
  }]
  const showHamburgerLink = () =>{
    setHamburger(prevValue => !prevValue)
  }

  const logout = () =>{
    localStorage.removeItem('user')
    window.location.href = '/login'
  }
  return (
    <>
    <header className={`p-5 md:px-20 w-full fixed top-0 z-999 flex shadow-sm ${mode == 'dark' ? 'bg-gray-900 text-white' : 'bg-white'} `}>
        <nav className='w-full flex items-center justify-between'>
            <div>
            <img src={mode == 'light' ?logo : darkLogo} alt="logo" width={150} height={32} />
            </div>
            <ul className='md:flex gap-8 hidden'>
               {navLink.map((nav)=>{
                if(nav.name==='Admin' && user?.user?.email !== "tuladharshashank11@gmail.com") {
                  return null
                }

                return <li className = "w-full"key={nav.name}><Link to={nav.url}>{nav.name}</Link></li>
               })}
            </ul>

            <div className='md:hidden flex gap-4 items-center'>
            {mode == 'light' ? (
                    <MdOutlineLightMode className='w-6 h-6' onClick={toggleMode}/>
               ) : 
               <MdLightMode onClick={toggleMode} className='w-6 h-6'/>}
              <GiHamburgerMenu size={30} onClick={showHamburgerLink}/>
            </div>

          
            <div className='md:flex items-center gap-4 cursor-pointer hidden'>
               {mode == 'light' ? (
                    <MdOutlineLightMode className='w-6 h-6' onClick={toggleMode}/>
               ) : 
               <MdLightMode onClick={toggleMode} className='w-6 h-6'/>}
               { user &&
               <>
                <IoCart className='w-6 h-6' onClick={()=>navigate('/cart')}/>
                  <p>{cartItems.length}</p>
                </>
                }
                  { user ?
                <Popover className='relative'>
                <PopoverButton>
                    <img src="profile-hardcode.jpg" alt="image" className='rounded-[100%] w-[50px] h-[50px] object-cover' />
                </PopoverButton>
                <PopoverPanel    
            transition
            anchor="bottom"
            className="bg-white rounded-xl text-sm/6 transition duration-200 ease-in-out [--anchor-gap:--spacing(5)] data-closed:-translate-y-1 data-closed:opacity-0 shadow-lg p-5 flex flex-col justify-center"
          >
            <p className='text-lg mb-2'>{user?.user?.displayName || usersData?.name}</p>
        <Button label="Log Out" className='bg-red-500 text-white rounded-md' onClick={logout}/>
      </PopoverPanel>
                </Popover> : <Button label='Login'  className='bg-red-500 text-white rounded-lg' onClick={() => navigate('/login')} /> }
            </div>
        </nav>
    </header>
      
        <Transition show={hamburger} className='fixed z-999 bottom-0'enter='transition ease-out duration-300' enterFrom="opacity-0 -translate-y-2" leave='transition ease-in duration-300' leaveFrom='opacity-0 translate-y-2' leaveTo="opacity-0 -translate-y-2">
        <div className='block md:hidden absolute w-full text-center bg-white shadow-sm py-4'>
        <ul className='space-y-6 '>
        
        {navLink.map((nav)=>{
          if(nav.name==='Admin' && user?.user?.email !== "tuladharshashank11@gmail.com") {
            return null
          }
         return <li className = "w-full"key={nav.name}><Link to={nav.url}>{nav.name}</Link></li>
        })}
         <div className='md:flex items-center gap-4 cursor-pointer'>
         {user ?
         <>
                <div className='flex justify-center items-center gap-2'>
                <IoCart className='w-6 h-6' onClick={()=>navigate('/cart')}/>
                <p>My Cart</p>
                </div>
                
                <div className='mt-6 flex justify-center items-center gap-2'>
                    <img src="profile-hardcode.jpg" alt="image" className='rounded-[100%] w-[50px] h-[50px] object-cover' />
                    <p>{user?.user?.name || user?.user?.displayName}</p>
                    <Button label="Log Out" className='bg-red-500 text-white rounded-lg' onClick={logout}/>
                </div></> :<Button label='Login'  className='bg-red-500 text-white rounded-lg' onClick={() => navigate('/login')} />  }
            </div>
     </ul>
     </div>
     </Transition>
     
    </>
  )
}

export default Navbar