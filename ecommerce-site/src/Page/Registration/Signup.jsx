import React, { useState } from 'react'
import { UseStateContext } from '../../Context/StateContext'
import Button from '../../Components/Button/Button'
import { FcGoogle } from "react-icons/fc";
import { Link } from 'react-router-dom';
import authFirebase from '../../Firebase/FirebaseAuth';
import { toast } from 'react-toastify';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { fireDB } from '../../Firebase/Firebase';
import store from '../../Firebase/FirebaseStore';
import Loading from '../../Components/Loader/Loading';

function Signup() {
    const [name,setName] = useState('')
    const [email, setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [confirmPassword,setConfirmPassword] = useState('')

    const {loading,setLoading} = UseStateContext()

    const {mode} = UseStateContext()
    async function signup(e){
        setLoading(true)
        e.preventDefault()
        console.log(name,email,password)
        try{
            if(password === confirmPassword){
            const user = await authFirebase.doCreateEmailwithPassword(email,password)
            console.log(user)
            if(user){
                var userData = {
                    name:name,
                    uid:user.user.uid,
                    email:user.user.email,
                    time:Timestamp.now()
                }   
                    await store.addUser(userData)
                    setEmail('')
                    setName('')
                    setPassword('')
                    setConfirmPassword('')
                    toast.success('Signup Successful')
                    setLoading(false)
                }
            }
            else{
                toast.error('Your Password doesnt match with confirmed password')
            }
        }
        catch (error){
            console.log(error)
            setLoading(false)
        }
    }
    return (
      <div className='flex justify-center items-center flex-col gap-4 h-1/2 lg:h-full '>
        {loading && <Loading />}
          <h1 className='text-4xl font-black text-center mt-20 text-red-500'>Create an Account</h1>
          <div className={`${mode == 'dark'?'bg-gray-900': 'bg-white'} h-fit w-[400px] lg:w-[500px] md:w-[500px] md:border-2 border-gray-300 p-10 rounded-2xl shadow-lg`}>
              <div>
                  <form onSubmit={signup} className='flex flex-col gap-4'>
                  <div className='flex flex-col gap-1'>
                      <label htmlFor="name">Name</label>
                      <input type="text" name="name" id="name" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Name' onChange={(e)=>setName(e.target.value)} value={name} required/>
                      </div>
                      <div className='flex flex-col gap-1'>
                      <label htmlFor="email">Email</label>
                      <input type="email" name="email" id="email" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Email' onChange={(e)=>setEmail(e.target.value)} value={email} required/>
                      </div>
                      <div className='flex flex-col gap-1'>
                      <label htmlFor="password">Password</label>
                      <input type="password" name="password" id="password" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Enter Your Password' onChange={(e)=>setPassword(e.target.value)} pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters" value={password} required/>
                      </div>
                      <div className='flex flex-col gap-1'>
                      <label htmlFor="confirmPassword">Confirm Password</label>
                      <input type="password" name="confirmPassword" id="confirmPassword" className='border-2 text-sm border-gray-400 rounded-md p-2' placeholder='Confirm Password' onChange={(e)=>setConfirmPassword(e.target.value)} value={confirmPassword} required/>
                      </div>
                      <Button label="Create An Account" className='bg-red-500 text-white rounded-md hover:bg-red-700 hover:scale-105 transition-all duration-300'/>
                  </form>
                  <p className='mt-4 text-center'><span className='text-red-500 font-bold hover: underline-offset-1 hover:underline transition-all duration-500 '><Link to='/login'>Go back</Link></span></p>
              </div>
          </div>
      </div>
    )
}

export default Signup