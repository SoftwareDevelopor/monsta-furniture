import axios from 'axios';
import React, { useContext, useState } from 'react'
import { useEffect } from 'react';
import { CgProfile } from 'react-icons/cg'
import { FaBars } from 'react-icons/fa'
import { ImProfile } from 'react-icons/im'
import { IoLogOutOutline } from "react-icons/io5";
import { usercontext } from '../../MainContext';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router';

export default function Header() {


    let {token} = useContext(usercontext)

    let route = useNavigate()
    let [imagepath, setimage] = useState("")

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/user/view-profile", {}, {
            headers: {
                "authorization": `Bearer ${token}`
            }
        })
            .then((res) => {
                if (res.data.status == true) {
                    toast.success(res.data.msg)
                    setimage(res.data.image_path + res.data._data.image)
                }
                else {
                    toast.warning(res.data.msg)
                    setimage("")
                }
                console.log(res.data)
            }).catch(() => {
                toast.error("Something went wrong...!")
            })

    }, [token])

    let logout = () => {
        token=""
        toast.success("User Logout Successfully...!")
        route('/login')
    }

    return (
        <header className='flex justify-between items-center bg-white p-3 border-b border-gray-300 '>
            <div className='flex items-center gap-3'>
                <FaBars className='text-lg cursor-pointer' />
                <h1 className='text-lg font-bold'>Dashboard</h1>
            </div>

            <div className='flex items-center gap-4 relative group'>
                <img src={imagepath} alt="Logo" className='w-[30px] h-[30px] rounded-full' />
                <div className="absolute top-[30px] right-0 bg-white shadow-lg rounded-lg w-[170px] px-4 py-5 hidden group-hover:block">
                    <Link to={'/admin-profile'}>
                        <h2 className=' cursor-pointer text-sm font-semibold flex gap-2 items-center'><CgProfile /> Profile</h2>
                    </Link>
                    <Link to={'/company-profile'}>
                        <p className=' cursor-pointer text-sm text-gray-800 font-semibold flex gap-2 items-center'> <ImProfile /> Company Profile</p>
                    </Link>
                    <p onClick={logout} className=' cursor-pointer text-sm font-semibold text-gray-800 flex gap-2 items-center'><IoLogOutOutline />LogOut</p>
                </div>
            </div>

        </header>
    )

}
