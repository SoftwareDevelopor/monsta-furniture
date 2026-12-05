'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { userDetails } from '@/app/slice/UserSlice';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import { webConfig } from '@/app/common/ConfigUtils';

export default function LoginRegister() {

    let [passwordvisible, setpasswordvisible] = useState(false);

    let [forgotPasswordmodalvisible, setforgotPasswordmodalvisible] = useState(false);

    let router = useRouter()

    let dispatch = useDispatch()

    const [preview, setPreview] = useState(null);

    const [bannerFile, setBannerFile] = useState(null);
    
    const onDrop = async (acceptedFiles) => {
        if (!acceptedFiles.length) return;

        try {
            const file = acceptedFiles[0];
            let finalFile = file;

            // Compress only if image is above 100 KB
            if (file.size > 100 * 1024) {
                const compressedFile = await webConfig(file);

                if (!(compressedFile instanceof Blob)) {
                    throw new Error("Compression function did not return a valid File/Blob");
                }

                finalFile = compressedFile;
            }

            setBannerFile(finalFile);

            const reader = new FileReader();

            reader.onload = () => {
                setPreview(reader.result);
            };

            reader.onerror = () => {
                console.error("FileReader error:", reader.error);
            };

            reader.readAsDataURL(finalFile);

        } catch (error) {
            console.error("Image processing error:", error);
        }
    };

    const { getRootProps, getInputProps } = useDropzone({
        maxFiles: 1,
        onDrop: onDrop,
        accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] }
    });


    let registerform = (e) => {
        e.preventDefault();
        axios.post(`${process.env.base_url}api/website/user/register`, e.target)
            .then((res) => {
                if (res.data.status == true) {
                    router.push('/')
                    dispatch(userDetails({
                        token: res.data.token
                    }))
                    e.target.reset()
                    setBannerFile(null)
                    setPreview(null)
                }
                else{
                    dispatch(userDetails({
                        token:null
                    }))
                }
            })
            .catch(() => {
                toast.error("Something went wrong...!")
            })
    }

    let loginuser = (e) => {
        e.preventDefault();
        axios.post(`${process.env.base_url}api/website/user/login-user`, {
            email: e.target.email.value,
            password: e.target.password.value,
            role_type: "User"
        })
            .then((res) => {
                if (res.data.status == true) {
                    router.push('/')
                    dispatch(userDetails({
                        token: res.data.token
                    }))
                    e.target.reset()
                }
                else{
                    dispatch(userDetails({
                        token:null
                    }))
                }
            })
            .catch(() => {
                toast.error("Something went wrong...!")
            })
    }

    let forgotPassword = (e) => {
        e.preventDefault()
        axios.post(`${process.env.base_url}api/website/user/forgot-password`, e.target)
            .then((response) => {
                if (response.data.status == true) {
                    dispatch(userDetails({
                        token: response.data.token
                    }))
                    router.push('/reset-password?token=' + response.data.token)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
    }

    return (
        <>

            <div className='bg-white text-black'>
                {
                    forgotPasswordmodalvisible ?

                        <>

                            <h2 className='text-3xl font-bold mb-4 '>Forgot Password</h2>
                            <form className='space-y-4 border border-gray-200 p-5 shadow-md rounded-md' onSubmit={forgotPassword}>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2' htmlFor='email'>Email *</label>
                                    <input type='email' name='email' id='loginemail' className='w-full p-2 border rounded focus:outline-0' placeholder='Enter your email' />
                                </div>
                                <div className='flex items-center justify-between mb-4'>
                                    <p onClick={() => setforgotPasswordmodalvisible(!forgotPasswordmodalvisible)} className=' cursor-pointer text-sm text-[#c09578]'>Login User!</p>
                                    <button type='submit' className='bg-[#c09578] text-white py-2 px-9 rounded-full hover:bg-[#a07b5f]'>Forgot Password</button>
                                </div>

                            </form>
                        </>

                        :

                        <>

                            <h2 className='text-3xl font-extralight mb-4 '>Login</h2>
                            <form className='space-y-4 border border-gray-200 p-5 shadow-md rounded-md' onSubmit={loginuser}>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2' htmlFor='email'>Email *</label>
                                    <input type='email' name='email' id='loginemail' className='w-full p-2 border rounded focus:outline-0' placeholder='Enter your email' />
                                </div>
                                <div className='mb-4'>
                                    <label className='block text-sm font-medium mb-2' htmlFor='password'>Password *</label>

                                    <div className="grid grid-cols-[95%_auto] items-center border rounded">
                                        <input type={passwordvisible ? 'text' : 'password'} name='password' id='password' className=' p-2 focus:outline-0 ' placeholder='Enter your password' />
                                        <span className='flex items-center justify-center me-5 eyeicon' onClick={() => setpasswordvisible(!passwordvisible)}>
                                            {passwordvisible ? <FiEye /> : <FiEyeOff />}
                                        </span>
                                    </div>
                                </div>
                                <div className='flex items-center justify-between mb-4'>
                                    <p onClick={() => setforgotPasswordmodalvisible(!forgotPasswordmodalvisible)} className=' cursor-pointer text-sm text-[#c09578]'>Lost your Password?</p>
                                    <button type='submit' className='bg-[#c09578] text-white py-2 px-9 rounded-full hover:bg-[#a07b5f]' >Login</button>
                                </div>

                            </form>
                        </>
                }

            </div>

            <div className=''>
                <h2 className='text-3xl font-extralight mb-4 '>Register</h2>
                <form autoComplete='off' className='space-y-4 border border-gray-200 p-5 shadow-md rounded-md' onSubmit={registerform}>
                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='name'>Name</label>
                        <input type='text' id='name' name='name' className='w-full p-2 border rounded focus:outline-0' placeholder='Enter your name' />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='email'>Email</label>
                        <input type='email' id='email' name='email' className='w-full p-2 border rounded focus:outline-0' placeholder='Enter your email' />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='mobile_number'>Mobile Number</label>
                        <input type="tel" name="mobile_number" id="mobile_number" className='w-full p-2 border rounded focus:outline-0' placeholder='Enter your mobile number' />
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='password'>Password</label>
                        <div className="grid grid-cols-[95%_auto] items-center border rounded">
                            <input type={passwordvisible ? 'text' : 'password'} name='password' id='password' className=' p-2 focus:outline-0' placeholder='Enter your password' />
                            <span className='flex items-center justify-center me-5 eyeicon' onClick={() => setpasswordvisible(!passwordvisible)}>
                                {passwordvisible ? <FiEye /> : <FiEyeOff />}

                            </span>
                        </div>
                    </div>
                    <div className='mb-4'>
                        <label className='block text-sm font-medium mb-2' htmlFor='image'>Profile Image</label>
                        <section className="container">
                            <div {...getRootProps({ className: 'border p-2 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-50' })}>
                                <input {...getInputProps()} name='image' />
                                <div className="flex flex-col gap-1 items-center">
                                    <p className=''>Drag 'n' drop banner image here, or click to select files</p>
                                    <p>Select Your Profile Photo...</p>
                                </div>
                            </div>
                            <aside>
                                {preview && (
                                    <div>
                                        <h4 className='mt-4 font-semibold'>Banner Preview</h4>
                                        <img src={preview} alt="Banner Preview" className="max-w-full max-h-96 mt-4 rounded-lg" />
                                        {bannerFile && <p className="text-sm text-gray-600 mt-2">Selected: {bannerFile.name}</p>}
                                    </div>
                                )}
                            </aside>
                        </section>
                    </div>
                    <button type='submit' className='px-8 bg-[#c09578] text-white py-2 items-self-end rounded-full hover:bg-[#a07b5f]' >Register</button>
                </form>
            </div>

        </>
    )
}
