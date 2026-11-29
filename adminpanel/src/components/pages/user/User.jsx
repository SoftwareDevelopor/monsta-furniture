import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { FaPen } from 'react-icons/fa6'
import { FiFilter, FiPenTool } from 'react-icons/fi'
import { GrNext, GrPrevious } from 'react-icons/gr'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

export default function User() {

    let [users, setusers] = useState([])
    let [page, setPage] = useState(1);
    let limit = 15;
    let [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/website/user/view-all-users", {
            page: page,
            limit: limit
        })
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    setusers(response.data._data)
                    setTotalPages(response.data.paggination.total_pages)
                    setPage(response.data.paggination.current_page)
                } else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Somethng went wrong...!")
            })

    }, [page, limit])

    let handlePrev = (e) => {
        e.preventDefault();
        if (page > 1) {
            setPage(page - 1);
        }
    };
    let handleNext = (e) => {
        e.preventDefault();
        if (page < totalPages) {
            setPage(page + 1);
        }
    };

    return (
        <div>
            <h3 className='text-lg border-b border-gray-400 py-3 mb-3'>Home/
                <Link to="/user" className='text-blue-500 hover:text-blue-700'>User</Link>
                <span>/View</span>
            </h3>

            <div className="border border-gray-300 rounded-lg m-[70px]">
                <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
                    <h2 className='text-3xl font-semibold'>View User</h2>
                    <div className="flex items-center justify-center gap-4 ms-9">
                        <button type="button" className='bg-blue-400 rounded-lg p-3'><FiFilter className='text-white text-4xl' /></button>
                        <button type="button" className='bg-green-700 py-3 rounded-lg text-2xl text-white font-medium px-8'>Change Status</button>
                        <button type="button" className='bg-red-600 py-3 px-9 text-2xl font-medium rounded-lg text-white'>Delete</button>
                    </div>
                </div>
                <ul class="text-sm font-medium bg-white dark:bg-gray-700 dark:text-white">
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-[20%_auto] items-center">
                        <div class="flex items-center gap-9">
                            <input id="vue-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <label for="vue-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Name</label>
                        </div>

                        <ul className='grid grid-cols-4 text-md gap-5 items-center'>
                            <li>Email</li>
                            <li>Phone Number</li>
                            <li>Status</li>
                            <li>Action</li>
                        </ul>

                    </li>
                    {
                        users.length > 0 ?

                            users.map((user, index) => {
                                return (
                                    <li key={index} class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-[20%_auto] items-center">
                                        <div class="flex items-center gap-9">
                                            <input id="react-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                                            <label for="react-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">{user.name}</label>
                                        </div>

                                        <ul className='grid grid-cols-4 gap-5 text-sm items-center justify-between text-center'>
                                            <li className='text-wrap'>{user.email}</li>
                                            <li className='text-wrap'>{user.mobile_number}</li>
                                            <li>
                                                <button type="button" className='bg-green-400 py-3 px-8 rounded-md text-md'>Active</button>
                                            </li>
                                            <li>
                                                <button type="button" className='bg-blue-800 w-[60px] h-[60px] rounded-full flex justify-center items-center'><FaPen className='text-2xl text-white' /></button>
                                            </li>
                                        </ul>

                                    </li>

                                )
                            })

                            :
                            <li>No any users found....</li>
                    }
                </ul>
            </div>

            <div className="flex items-center justify-center gap-3 my-6">
                <button
                    onClick={handlePrev}
                    className="py-3.5 flex gap-2 items-center text-white text-md font-bold bg-[#1b1f4d] rounded-xl px-6 border cursor-pointer "
                >
                    <GrPrevious /> Prev
                </button>
                <button className="w-10 h-10 border rounded-lg group hover:bg-[#4d228d] hover:border-0">
                    {page}
                </button>
                <button
                    onClick={handleNext}
                    className="py-3.5 bg-[#1b1f4d] text-white text-md font-bold rounded-xl flex items-center gap-2 px-6 border"
                >
                    Next <GrNext className="text-white text-md font-bold" />
                </button>
            </div>
            <div className="text-center  mb-8">
                Page {page} of {totalPages}
            </div>

        </div>
    )
}
