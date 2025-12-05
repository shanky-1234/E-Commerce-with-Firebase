import React from 'react'
import { Navigate, Route, Router, Routes, useNavigate } from 'react-router-dom'
import Home from './Page/Home'
import Order from './Page/Order'
import Cart from './Page/Cart'
import Dashboard from './Page/Admin/Dashboard/Dashboard'
import NoPage from './Page/NoPage'

import Login from './Page/Registration/Login'
import Signup from './Page/Registration/Signup'
import ProductInfo from './Page/ProductInfo'
import AllProducts from './Page/AllProducts'
import AddProducts from './Page/Admin/Dashboard/AddProducts'
import EditProducts from './Page/Admin/Dashboard/EditProducts'
import { ToastContainer} from 'react-toastify';


function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/order' element={<Order />} />
        <Route path='/allproduct' element={
          <ProtectedRoute>
          <AllProducts/>
          </ProtectedRoute>} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/dashboard' element={
          <ProtectedRouteForAdmin>
          <Dashboard/>
          </ProtectedRouteForAdmin>} />
        <Route path='/product-info/:id' element={<ProductInfo />} />
        <Route path='/*' element={<NoPage/>} />
        <Route path='/login' element={<Login />}/>
        <Route path='/signup' element={<Signup />} />
        <Route path='/addproducts' element={
           <ProtectedRouteForAdmin>
          <AddProducts />
         
          </ProtectedRouteForAdmin>} />
        <Route path='/updateproducts' element={
          <ProtectedRouteForAdmin>
          <EditProducts />
          </ProtectedRouteForAdmin>} />

      </Routes>
      <ToastContainer />
      
      </>
     
  )
}

export default App

export const ProtectedRoute = ({children}) =>{
  const userData = localStorage.getItem('user')
  if (userData){
    return children
  } else{
    return <Navigate to={'/login'} />
  }
}

export const ProtectedRouteForAdmin = ({children}) =>{
  const admin = JSON.parse(localStorage.getItem('user'))
  if(admin.user.email == 'tuladharshashank11@gmail.com'){
    return children
  }
  else{
    return <Navigate to={'/login'} />
  }
}