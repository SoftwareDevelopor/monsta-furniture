'use client'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

export default function ResetPassword() {

    let [passwordvisible,setpasswordvisible]=useState(false)
    let router=useRouter()
    let token=useSelector((store)=>{
        return store.userdetails.token
    })

    let handleresetpassword=(e)=>{
        e.preventDefault()
        axios.post(`${process.env.base_url}api/website/user/reset-password`, e.target,{
            headers:{
                'authorization': `Bearer ${token}`
            }
        })
        .then((response)=>{
            if(response.status==true){
                router.push('/login-register')
            }
        }).catch(()=>{
            toast.error("Something went wrong...!")
        })
    }
    return (
        <>
            <div className="grid grid-cols-1 max-w-md w-full border rounded-lg border-gray-300 mx-auto items-center justify-center p-[30px] my-[60px]">
                <h1 className='text-lg font-bold mb-3'>Reset Password</h1>
                <form action="" onSubmit={handleresetpassword}>
                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='password'>New Password *</label>
                        <div className="grid grid-cols-[95%_auto] items-center border rounded">
                            <input type={passwordvisible ? 'text' : 'password'} name='new_password' id='password' className=' p-2 ' placeholder='Enter your password' />
                            <span className='flex items-center justify-center me-5 eyeicon' onClick={() => setpasswordvisible(!passwordvisible)}>
                                {passwordvisible ? <FiEye /> : <FiEyeOff />}
                            </span>
                        </div>
                    </div>

                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='password'>Confirm Password *</label>

                        <div className="grid grid-cols-[95%_auto] items-center border rounded">
                            <input type={passwordvisible ? 'text' : 'password'} name='confirm_password' id='password' className=' p-2 ' placeholder='Enter your password' />
                            <span className='flex items-center justify-center me-5 eyeicon' onClick={() => setpasswordvisible(!passwordvisible)}>
                                {passwordvisible ? <FiEye /> : <FiEyeOff />}

                            </span>
                        </div>
                    </div>

                    <button type="submit" className='bg-[#c09578] text-white py-2 px-9 rounded-full hover:bg-[#a07b5f]'>Reset Password</button>

                </form>
            </div>
        </>
    )
}
