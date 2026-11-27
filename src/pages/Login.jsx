import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { AdminContext } from '../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { DoctorContext } from '../context/DoctorContext'
function Login() {
    const [state,setState]=useState('Admin')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const {setAdminToken,backendUrl}=useContext(AdminContext)//with the help of this we can call Api from this page
    const {setDToken,dToken}=useContext(DoctorContext)
    const onSubmitHandler=async(event)=>{
        event.preventDefault()
        try {
            if(state==='Admin'){
                //to destructure the response which we get from APicall in (data)
                const {data}=await axios.post(backendUrl+'/api/admin/login',{email,password})//sending email and password to the backend and getting response from there
                if(data.success){
                    //now save this token in state variable
                    setAdminToken(data.token)
                    //now putting details in localStorage
                    localStorage.setItem('adminToken',data.token)
                    setEmail('')
                    setPassword('')
                }
                else{
                    toast.error(data.message)
                }
            }
            else{
                //for doctor login
                  const {data}=await axios.post(backendUrl+'/api/doctor/login',{email,password})//sending email and password to the backend and getting response from there
                if(data.success){
                    //now save this token in state variable
                    setDToken(data.token)
                    //now putting details in localStorage
                    localStorage.setItem('doctorToken',data.token)
                    setEmail('')
                    setPassword('')
                }
                else{
                    toast.error(data.message)
                }
            }
        } catch (error) {
            
        }
    }

  return (
    <form className='min-h-[80vh] flex items-center' onSubmit={onSubmitHandler}>
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg '>
            <p className='text-2xl font-semibold m-auto'>
                <span className='text-primary'>{state}</span> Login
            </p>
            <div className='w-full '>
                <p>Email</p>
                <input onChange={(e)=>setEmail(e.target.value)} value={email} className='border border-[#DADADA] rounded w-full p-2 mt-1' type="email" required/>
            </div>
            <div className='w-full'>
                <p>Password</p>
                <input type="password" required className='border border-[#DADADA] rounded w-full p-2 mt-1' onChange={(e)=>setPassword(e.target.value)} value={password}/>
            </div>
            <button className='bg-primary text-white w-full py-2 rounded-md text-base'>Login</button>
            {state==='Admin'?
        <p>Doctor Login? <span className='text-primary underline cursor-pointer' onClick={(e)=>setState('Doctor')}>Click here</span></p>:
        <p>Admin Login? <span className='text-primary underline cursor-pointer' onClick={(e)=>setState('Admin')}>Click here</span></p>        
        }
        </div>
    </form>
  )
}

export default Login