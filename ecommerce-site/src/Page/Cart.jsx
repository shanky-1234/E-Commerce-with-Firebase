import React, { useEffect, useState } from 'react'
import Layout from '../Components/Layout/Layout'
import CartCard from '../Components/ProductCard/CartCard'
import Button from '../Components/Button/Button'
import PopUp from '../Components/Popup/PopUp'
import { UseStateContext } from '../Context/StateContext'
import { useDispatch, useSelector } from 'react-redux'
import { deleteFromCart } from '../Redux/CartSlice'
import { toast } from 'react-toastify'

function Cart() {
  const [totalAmount,setTotalAmount] = useState(0)
  const {mode} = UseStateContext()
  const [name,setName] = useState('')
  const [address,setAddress] = useState('')
  const [pincode,setPincode] = useState('')
  const [phoneNumber,setPhonenumber] = useState('')
  const cartItems = useSelector((state)=>state.cart)
  const dispatch = useDispatch()
  console.log(cartItems)
  const deleteCart = (product)=>{
    dispatch(deleteFromCart(product))
  }

  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cartItems))
  },[cartItems])

  useEffect(()=>{
    let temp = 0
    cartItems.forEach(item => {
      temp = temp + parseInt(item.price)
      setTotalAmount(temp)
      console.log(temp)
    });
  },[cartItems])

  const shippingTotal = parseInt(100)
  const grandTotal = shippingTotal + totalAmount

  console.log(totalAmount)

  const buyNow = async ()=>{
    if(name === '' || address === '' || pincode === '' || phoneNumber === ''){
      toast.error('All Fields Are Required!',{
        position:'top-center',
        autoClose:1000,
        hideProgressBar:false,
        closeOnClick:true,
        pauseOnHover:true,
        draggable:true,
        progress:undefined,
        theme:'colored'
      })
    }

  const address = {
    name,
    address,
    pincode,
    phoneNumber,
    date: new Date().toLocaleString(
      "en-US",
      {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }
    )
  }
   var options = {
      key: "",
      key_secret: "",
      amount: parseInt(grandTotal * 100),
      currency: "INR",
      order_receipt: 'order_rcptid_' + name,
      name: "Sportify",
      description: "for testing purpose",
      handler: function (response) {
          console.log(response)
          toast.success('Payment Successful')
          const paymentId = response.razorpay_payment_id
          const orderInfo = {
            cartItems,
            addressInfo,
            date: new Date().toLocaleString(
              "en-us",{
                day:"2-digit",
                month:"short",
                year:"numeric"
              }
            ),
          email :JSON.parse(localStorage.getItem('user')).user.email,
          uid :JSON.parse(localStorage.getItem('user')).user.uid,
          paymentId
          }
          try{
            const orderRef = collection(fireDB,"order")
            addDoc(orderRef,orderInfo)
          }
          catch(error){
            console.log(error)
          }
  }
    }
  
  var pay = new window.Razorpay(options);
  pay.open();
  console.log(pay)
  }
  return (
    <Layout>
      <section className='mt-12 px-10 md:px-40'>
        <h1 className='text-4xl font-bold'>My Cart</h1>
        <div className='mt-6 flex flex-col md:flex-row gap-5 h-full'>
          <div className='w-full h-full flex flex-col gap-3'>
             {cartItems.map((cart,index)=>{
              let {productTitle,image_url,category,price} = cart
              return <CartCard key={index} title={productTitle} image_url={image_url} category={category} price={price} onClick={()=>deleteCart(cart)}/>
             })} 
          </div>
          <div className='w-full md:w-1/2 p-6 border-2 border-gray-200 shadow-lg rounded-md h-fit '>
                
                <div className='flex flex-col md:flex-row md:justify-between'>
                <h6>Subtotal</h6>
                <h6 className='font-bold'>Rs.{totalAmount}</h6>
                </div>
                <div className='flex flex-col md:flex-row md:justify-between'>
                <h6>Delivery Charge</h6>
                <h6 className='font-bold'>Rs.{shippingTotal}</h6>
                </div>
                <hr className='text-gray-300 my-3'/>
                <div className='flex flex-col md:flex-row md:justify-between'>
                <h6 className='font-bold'>Total</h6>
                <h6 className='font-black text-lg text-red-500'>Rs.{grandTotal}</h6>
                </div>
                <PopUp />

          </div>
        </div>
      </section>
      
    </Layout>
  )
}

export default Cart