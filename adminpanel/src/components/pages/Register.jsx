import axios from 'axios'
import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useDropzone } from 'react-dropzone'
import { toast } from 'react-toastify'
import { usercontext } from '../../MainContext'
import { BsEyeFill, BsEyeSlash } from 'react-icons/bs'
import { config } from '../../configUtils/config'

export default function Register() {

    let navigate = useNavigate()

    const [preview, setPreview] = useState(null);

    const [bannerFile, setBannerFile] = useState(null);

    let { settoken } = useContext(usercontext)

    let [password, setpassword] = useState(false)


    const onDrop = async (acceptedFiles) => {
        if (!acceptedFiles.length) return;

        try {
            const file = acceptedFiles[0];
            let finalFile = file;

            // Compress only if image is above 100 KB
            if (file.size > 100 * 1024) {
                const compressedFile = await config(file);

                console.log("Compressed file:", compressedFile);

                if (!(compressedFile instanceof Blob)) {
                    throw new Error("Compression function did not return a valid File/Blob");
                }

                if (compressedFile.size > 100 * 1024) {
                    alert("Image size is still above 100 KB");
                    return;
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

            console.log("Final image size:", (finalFile.size / 1024).toFixed(2), "KB");

        } catch (error) {
            console.error("Image processing error:", error);
        }
    };
    
    const { getRootProps, getInputProps } = useDropzone({
        maxFiles: 1,
        onDrop: onDrop,
        accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] }
    });
    
    let registeradminUser = (event) => {
        event.preventDefault()
        axios.post(`${import.meta.env.VITE_API_BASE_URL}api/admin/user/register`, event.target)
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    settoken(response.data.token)
                    if (window.confirm("Are you want to register the new company")) {
                        navigate('/company-profile')
                    } else {
                        navigate('/')
                    }
                } else {
                    toast.info(response.data.msg)
                }
                event.target.reset()
            }).catch((error) => {
                console.log(error)
                toast.error("Something went wrong...!")
                event.target.reset()
            })
    }
    return (
        <>

            <div className='flex flex-col mt-8 gap-5 justify-center items-center mx-auto'>
                <img src="./logo.png" alt="Monsta Furniture" className='max-w-[150px] w-full' />
                <div className='flex justify-center items-center shadow-lg'>
                    <div className='bg-white rounded px-8 pt-6 pb-8 mb-4'>
                        <h1 className='text-2xl font-bold text-center mb-4'>Sign in to your account</h1>
                        <form className='space-y-4' onSubmit={registeradminUser}>

                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                                    Name*
                                </label>
                                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="name" name='name' type="text" required placeholder="User Name..." />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="useremail">
                                    Email*
                                </label>
                                <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="useremail" name='email' type="email" aria-required placeholder="Useremail..." required />
                            </div>
                            <div className="">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                    Password*
                                </label>
                                <div className="flex items-center gap-3 pe-2 border rounded">

                                    <input className=" rounded w-full py-1.5 px-3 text-gray-700 focus:outline-none" id="password" name='password' type={password ? "password" : "text"} required placeholder="******************" />
                                    {password ? <BsEyeSlash onClick={(() => setpassword(false))} /> : <BsEyeFill onClick={() => setpassword(true)} />}
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">
                                    Image
                                </label>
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



                            <button className="bg-blue-500 hover:bg-blue-700 text-white w-full font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer" type="submit" >
                                Sign In
                            </button>
                        </form>
                        <Link to={'/login'}><h1 className='text-lg my-2 text-green-700'>Already an Admin..! Login Admin</h1></Link>
                    </div>
                </div>
            </div>
        </>
    )
}
