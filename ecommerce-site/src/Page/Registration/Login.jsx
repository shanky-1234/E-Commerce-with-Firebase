import React, { useState } from 'react'
import { UseStateContext } from '../../Context/StateContext'
import Button from '../../Components/Button/Button'
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from 'react-router-dom';
import authFirebase from '../../Firebase/FirebaseAuth';
import { toast } from 'react-toastify';
import store from '../../Firebase/FirebaseStore';
import { Timestamp } from 'firebase/firestore';

function Login() {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const navigate = useNavigate()

  const {mode,loading,setLoading} = UseStateContext()

  async function login(e){
    e.preventDefault()
    setLoading(true)
    try{
      const user = await authFirebase.doSignInWithEmailAndPassword({email,password})
      localStorage.setItem("user",JSON.stringify(user))
      toast.success('Login Successful!')
      navigate('/')
      setLoading(false)


    }
    catch(error){
      console.log(error)
    }
  }

  async function signinWithGoogle(e){
    e.preventDefault()
    setLoading(true)
    try{
      const user =  await authFirebase.doGoogleSignIn()
      console.log(user)
      if(user){
                      var userData = {
                          name:user.user.displayName,
                          uid:user.user.uid,
                          email:user.user.email,
                          time:Timestamp.now()
                      }   
                      await store.addUser(userData)
                      localStorage.setItem("user",JSON.stringify(user))
                      toast.success('Login Sucessfull with Google')
                      setLoading(false)
                      navigate('/')
    }

  }
    catch(error){
      console.log(error)
    }
  }
  return (
    <div className='flex justify-center items-center flex-col gap-4 h-screen'>
        <h1 className='text-4xl font-black text-center mt-20 text-red-500'>Login and Start Shopping</h1>
        <div className={`${mode == 'dark'?'bg-gray-900': 'bg-white'} h-fit w-[400px] lg:w-[500px] md:w-[500px] md:border-2 border-gray-300 p-10 rounded-2xl shadow-lg`}>
            <div>
                <form onSubmit={login} className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-1'>
                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Email' onChange={(e) => setEmail(e.target.value)} value={email}/>
                    </div>
                    <div className='flex flex-col gap-1'>
                    <label htmlFor="password">Password</label>
                    <input type="password" name="password" id="password" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Password' onChange={(e) => setPassword(e.target.value)} value={password}/>
                    </div>
                    <Button label="Login" className='bg-red-500 text-white rounded-md hover:bg-red-700 hover:scale-105 transition-all duration-300'/>
                    
                </form>
                <Button label={ <><FcGoogle size={30}/> Log in with Google</>} className='bg-white border-2 border-black rounded-md flex justify-center items-center gap-2 hover:scale-105 transition-all duration-300 w-full mt-4' onClick={signinWithGoogle}/>
                <p className='mt-2 text-center'>Don't Have an Account? <span className='text-red-500 font-bold hover: underline-offset-1 hover:underline transition-all duration-500 '><Link to='/signup'>Create Account</Link></span></p>
            </div>
        </div>
    </div>
  )
}

export default Login