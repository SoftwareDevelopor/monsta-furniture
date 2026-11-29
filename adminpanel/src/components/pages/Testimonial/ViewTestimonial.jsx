import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BsSearch } from 'react-icons/bs'
import { FaPen } from 'react-icons/fa'
import { FiFilter } from 'react-icons/fi'
import { GrNext, GrPrevious } from 'react-icons/gr'
import { MdFilterAltOff } from 'react-icons/md'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

export default function ViewTestimonial() {

    let [testimonials, settestimonials] = useState([])

    let [imagepath, setimagepath] = useState("")

    let [showfilter, setshowfilter] = useState(false)

    let [ChangeStatus, setChangeStatus] = useState(false)

    let [testimonial, settestimonial] = useState("")
    let [rating, setrating] = useState(null)

    let [page, setPage] = useState(1)

    let limit = 15;
    let [totalPages, setTotalPages] = useState(1);
    let [checkedvalue, setCheckedvalue] = useState([]);

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/testimonial/view-testimonial", {
            page: page,
            limit: limit,

        })
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    settestimonials(response.data._data)
                    setimagepath(response.data.imagePath)
                    setTotalPages(response.data.pagination.total_page)
                    setPage(response.data.pagination.page)
                }
                else {
                    toast.info(response.data.msg)
                    settestimonials([])
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
    }, [limit, page, ChangeStatus, rating, testimonial])

    let changeStatusTestimonial = () => {
        setChangeStatus(!ChangeStatus)
        if (checkedvalue.length > 0) {
            if (window.confirm("Are you sure want to change the status ?")) {
                axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/testimonial/change-status-testimonial", {
                    id: checkedvalue,
                    status: ChangeStatus
                }).then((response) => {
                    if (response.data.status == true) {
                        toast.success(response.data.msg)
                    }
                    else {
                        toast.info(response.data.msg)
                    }
                }).catch(() => {
                    toast.error("Something went wrong...!")
                })
            }
        }
        else {
            alert("Please select at least one input checkbox...!")
        }
    }

    let deleteTestimonial = () => {
        if (checkedvalue.length > 0) {
            if (window.confirm("Are you sure want to delete this Testimonial ?")) {
                axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/testimonial/delete-testimonial", {
                    id: checkedvalue
                }).then((response) => {
                    if (response.data.status == true) {
                        toast.success(response.data.msg)
                        setChangeStatus(!ChangeStatus)
                    }
                    else {
                        toast.info(response.data.msg)
                        setChangeStatus(false)
                    }
                }).catch(() => {
                    toast.error("Something went wrong...!")
                    setChangeStatus(false)
                })
            }
        }
        else {
            alert("Please select at least one input checkbox ?")
        }
    }

    let checkeddAll = () => {
        if (checkedvalue.length === testimonials.length) {
            setCheckedvalue([]);
        } else {
            let d = [];
            testimonials.forEach((item) => {
                d.push(item._id);
            });
            setCheckedvalue(d);
        }
    };

    let singleCheck = (checkedIdValue) => {
        if (checkedvalue.includes(checkedIdValue)) {
            let filtereddata = checkedvalue.filter((item) => item != checkedIdValue);
            setCheckedvalue(filtereddata);
        } else {
            let d = [...checkedvalue, checkedIdValue];
            setCheckedvalue(d);
        }
    };

    let searchfilter = (e) => {
        e.preventDefault()
        settestimonial(e.target.name.value)
        setrating(e.target.rating.value)
    }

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
                <Link to="/Testimonial/add" className='text-blue-500 hover:text-blue-700'>Testimonial</Link>
                <span>/View</span>
            </h3>


            <form
                action=""
                onSubmit={searchfilter}
                className={`items-center p-3 rounded-lg border-[0.1px] border-gray-400 gap-2 ${showfilter ? "flex" : "hidden"
                    } mx-5`}
                autoComplete="off"
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Search by name..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                // You can add value/onChange for controlled input if needed
                />
                <input type="number" name="rating" className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder='Search by rating..' id="" />
                <button
                    type="submit"
                    className="bg-blue-500 w-12 h-12 rounded-lg cursor-pointer flex items-center justify-center"
                // Add onClick handler for search if needed
                >
                    <BsSearch className="text-xl" />
                </button>
            </form>

            <div className="border border-gray-300 rounded-lg m-[15px]">
                <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
                    <h2 className='text-3xl font-semibold'>View Testimonials</h2>
                    <div className="flex items-center justify-center gap-4 ms-9">
                        <button onClick={() => setshowfilter(!showfilter)} type="button" className='bg-blue-400 rounded-lg p-3'>

                            {showfilter ? (
                                <MdFilterAltOff className="text-white text-2xl" />
                            ) : (
                                <FiFilter className="text-white text-2xl" />
                            )}
                        </button>
                        <button type="button" className='bg-green-700 py-2 rounded-lg text-xl text-white font-medium px-6' onClick={changeStatusTestimonial}>Change Status</button>
                        <button type="button" className='bg-red-600 py-2 px-7 text-xl font-medium rounded-lg text-white' onClick={deleteTestimonial}>Delete</button>
                    </div>
                </div>


                <div class=" ">
                    <table class="w-full text-md text-center text-gray-500 dark:text-gray-400">
                        <thead class=" text-md text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr className='flex items-center justify-between gap-3 px-5'>
                                <th scope="col" class=" py-4 flex items-center justify-center gap-2">
                                    <input
                                        type="checkbox"
                                        name=""
                                        id=""
                                        onChange={checkeddAll}
                                        checked={
                                            checkedvalue.length == testimonials.length &&
                                                testimonials.length > 0
                                                ? "checked"
                                                : ""
                                        }
                                    />
                                    Name
                                </th>
                                <th scope="col" class=" py-3">
                                    Image
                                </th>
                                <th scope="col" class=" py-3">
                                    Description
                                </th>
                                <th scope="col" class=" py-3">
                                    Ratings
                                </th>
                                <th scope="col" class=" py-3">
                                    Designation
                                </th>
                                <th scope="col" class=" py-3">
                                    Order
                                </th>
                                <th scope="col" class=" py-3">
                                    Status
                                </th>
                                <th scope="col" class=" py-3">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody >
                            {testimonials.length > 0
                                ? testimonials.map((item, index) => {
                                    return (
                                        <tr
                                            key={index}
                                            class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 flex items-center justify-between px-1"
                                        >
                                            <td
                                                scope='col'
                                                class=" py-9 text-gray-900 dark:text-white flex items-center justify-center gap-1"
                                            >
                                                <input
                                                    type="checkbox"
                                                    name=""
                                                    id=""
                                                    onChange={() => singleCheck(item._id)}
                                                    checked={
                                                        checkedvalue.includes(item._id) ? "checked" : ""
                                                    }
                                                />
                                                {item.name}
                                            </td>
                                            <td class="py-4" scope='col'>
                                                <img src={imagepath + item.image} alt="" className='w-8 h-8 rounded-lg' />
                                            </td>
                                            <td class=" py-4" scope='col'>{item.description?.length > 30 ? item.description.substring(0,17) + "..." : item.description}</td>
                                            <td class=" py-4" scope='col'>{item.rating}</td>
                                            <td class=" py-4" scope='col'>{item.designation}</td>
                                            <td class=" py-4" scope='col'>{item.order}</td>
                                            <td class=" py-4" scope='col'>

                                                {
                                                    item.status == true ?

                                                        <button type="button" className='border py-2 px-3 w-[120px] rounded-lg bg-red-600 text-white'> "Deactivate"
                                                        </button>
                                                        :


                                                        <button type="button" className='border py-2 px-3 w-[120px] rounded-lg bg-green-800 text-white'>"Activate"
                                                        </button>
                                                }
                                            </td>


                                            <td class=" py-4" scope='col'>
                                                <Link
                                                    to={`/Testimonial/update/${item._id}`}
                                                    class="font-medium text-blue-600 dark:text-blue-500 flex items-center justify-center w-10 h-10 rounded-full border hover:underline"
                                                >
                                                    <FaPen />
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })
                                :
                                (

                                    <td colSpan={7} className="text-center">
                                        No any Sub Sub Categories
                                    </td>

                                )
                            }
                        </tbody>
                    </table>
                </div>


                {/* <ul class="text-sm font-medium bg-white dark:bg-gray-700 dark:text-white">
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center">
                        <div class="flex items-center gap-3 ">
                            <input id="vue-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <label for="vue-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Name</label>
                        </div>

                        <ul className='grid grid-cols-6 text-md gap-7 col justify-between items-center'>
                            <li>Image</li>
                            <li>Designation</li>
                            <li>Ratings</li>
                            <li>Order</li>
                            <li>Status</li>
                            <li>Action</li>
                        </ul>

                    </li>
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9">
                        <div class="flex items-center gap-9">
                            <input id="react-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <label for="react-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Neil Sims</label>
                        </div>

                        <ul className='grid grid-cols-6 text-md justify-center items-center gap-5'>
                            <li>
                                <img src="https://packshifts.in/images/iso.png" alt="Material" className='w-16 h-16' />
                            </li>
                            <li>CEO of SunPark</li>
                            <li>5</li>
                            <li>1</li>
                            <li>
                                <button type="button" className='bg-green-400 py-3 px-8 rounded-md text-md'>Active</button>
                            </li>
                            <li>
                                <button type="button" className='bg-blue-800 w-[50px] h-[50px] rounded-full flex justify-center items-center'><FaPen className='text-xl text-white' /></button>
                            </li>
                        </ul>

                    </li>
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-2 justify-between items-center gap-9">
                        <div class="flex items-center gap-9">
                            <input id="react-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <label for="react-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Neil Sims</label>
                        </div>

                        <ul className='grid grid-cols-6 text-md justify-center items-center'>
                            <li>
                                <img src="https://packshifts.in/images/iso.png" alt="Material" className='w-16 h-16' />
                            </li>
                            <li>CEO of SunPark</li>
                            <li>5</li>
                            <li>1</li>
                            <li>
                                <button type="button" className='bg-green-400 py-3 px-8 rounded-md text-md'>Active</button>
                            </li>
                            <li>
                                <button type="button" className='bg-blue-800 w-[50px] h-[50px] rounded-full flex justify-center items-center'><FaPen className='text-xl text-white' /></button>
                            </li>
                        </ul>

                    </li>


                </ul> */}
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
