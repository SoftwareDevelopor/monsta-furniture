import axios from 'axios';
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { usercontext } from '../../MainContext';
import { BsEyeFill, BsEyeSlash } from 'react-icons/bs';

export default function Login() {
    let router = useNavigate()

    let { settoken } = useContext(usercontext)

    let [password, setpassword] = useState(false)

    let [forgotpassword, setforgotpassword] = useState(false)



    let loginadminuser = (e) => {
        e.preventDefault()
        let obj = {
            email: e.target.email.value,
            password: e.target.password.value
        }
        axios.post('https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/user/login', obj)
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    settoken(response.data.token)
                    router('/')
                }
                else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })

    }

    let handleforgotPassword=(e)=>{
        e.preventDefault()
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/user/forgot-password",e.target)
        .then((res)=>{
            if(res.data.status==true){
        
                toast.success(res.data.msg)
                settoken(res.data.token)
            }
            else{
                toast.warning(res.data.msg)
            }
            e.target.reset()
        }).catch(()=>{
            e.target.reset()
            toast.error("Something went wrong..!")
        })
    }

    return (
        <div className='flex flex-col gap-5 justify-center items-center mx-auto'>
            {/* <img src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" alt="" /> */}
            <img src="./logo.png" alt="" className='max-w-[150px] w-full' />
            <div className='flex justify-center items-center shadow-lg border'>
                <div className='bg-white rounded px-8 pt-6 pb-8 mb-4'>
                    <h1 className='text-2xl font-bold text-center mb-4'><u>{ forgotpassword ? "Forgot Password" : "LogIn to your account" }</u></h1>
                    <form className='' onSubmit={ forgotpassword ? handleforgotPassword : loginadminuser}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                Email*
                            </label>
                            <input className=" border rounded w-full py-2 px-3 text-gray-700 focus:outline-none" id="username" name='email' type="email" aria-required placeholder="User Email..." required />
                        </div>
                        {
                            forgotpassword ? "" :
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                        Password*
                                    </label>
                                    <div className="flex items-center gap-3 pe-2 border rounded">

                                        <input className=" rounded w-full py-1.5 px-3 text-gray-700 focus:outline-none" id="password" name='password' type={password ? "password" : "text"} required placeholder="******************" />
                                        {password ? <BsEyeSlash onClick={(() => setpassword(false))} /> : <BsEyeFill onClick={() => setpassword(true)} />}
                                    </div>
                                    <p className='mt-3 text-red-500 cursor-pointer' onClick={() => setforgotpassword(true)}>Forgot Password..!</p>
                                </div>
                        }
                        <button className="bg-blue-500 hover:bg-blue-700 text-white w-full font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer" type="submit" >
                            {forgotpassword ? "Send Link" : "Log In"}
                        </button>
                        {
                            forgotpassword ? <p onClick={()=>setforgotpassword(false)} className='mt-6 font-extrabold text-center bg-[url("./textBackground.png")] cursor-pointer bg-cover bg-center h-8'>Login with the account</p> : ""
                        }
                    </form>

                </div>
            </div>
        </div>
    );
}
