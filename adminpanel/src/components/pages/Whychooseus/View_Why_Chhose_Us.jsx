import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { BsSearch } from 'react-icons/bs';
import { FaPen } from 'react-icons/fa'
import { FiFilter } from 'react-icons/fi'
import { GrNext, GrPrevious } from 'react-icons/gr';
import { MdFilterAltOff } from 'react-icons/md';
import { Link } from 'react-router'
import { toast } from 'react-toastify';

export default function View_Why_Chhose_Us() {

    let [checkedvalue, setCheckedvalue] = useState([]);

    let [whychooseus, setWhychooseus] = useState([])

    let [imagepath, setimagepath] = useState("")

    let [changestatus, setchangestatus] = useState(false)

    let [showfilter, setshowfilter] = useState(false)

    let [ChangeStatus, setChangeStatus] = useState(false)

    let [title, settitle] = useState("")

    let [page, setPage] = useState(1)

    let limit = 15;
    let [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/why-choose-us/view", {
            title,
            page: page,
            limit: limit,
        }).then((response) => {
            if (response.data.status == true) {
                toast.success(response.data.msg)
                setWhychooseus(response.data._data)
                setimagepath(response.data.imagePath)
                setTotalPages(response.data.pagination.total_page)
                setPage(response.data.pagination.page)
            }
            else {
                toast.warning(response.data.msg)
                setWhychooseus([])
                setimagepath("")
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
            setWhychooseus([])
            setimagepath("")
        })
    }, [title, changestatus, ChangeStatus, page, limit])

    let deletewhychooseus = () => {
        if (checkedvalue.length > 0) {
            if (window.confirm("Are you want to sure to delete this why choose us..?")) {
                axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/why-choose-us/delete", {
                    id: checkedvalue
                })
                    .then((response) => {
                        if (response.data.status == true) {
                            setchangestatus(!changestatus)
                            toast.success(response.data.msg)
                        }
                        else {
                            toast.warning(response.data.msg)
                            setchangestatus(false)
                        }
                    }).catch(() => {
                        toast.error("Something went wrong...!")
                    })
            }
        } else {
            alert("Please select at least one why choose us..!")
        }
    }

    let checkeddAll = () => {
        if (checkedvalue.length === whychooseus.length) {
            setCheckedvalue([]);
        } else {
            let d = [];
            whychooseus.forEach((item) => {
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

    let changeStatus = () => {
        setChangeStatus(true)
        if (checkedvalue.length > 0) {
            axios.put("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/why-choose-us/change-status", {
                id: checkedvalue,
                status: ChangeStatus
            }).then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                }
                else {
                    toast.info(response.data.msg)
                    setChangeStatus(false)
                }
            }).catch(() => {
                setChangeStatus(false)
                toast.error("Something went wrong...!")
            })
        }
    }

    let searchfilter = (e) => {
        e.preventDefault()
        settitle(e.target.title.value)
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
                <Link to="/why-choose-us/add" className='text-blue-500 hover:text-blue-700'>Why Choose Us</Link>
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
                    name="title"
                    placeholder="Search color..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                // You can add value/onChange for controlled input if needed
                />
                <button
                    type="submit"
                    className="bg-blue-500 w-12 h-12 rounded-lg cursor-pointer flex items-center justify-center"
                // Add onClick handler for search if needed
                >
                    <BsSearch className="text-xl" />
                </button>
            </form>

            <div className="border border-gray-300 rounded-lg m-4">
                <div className="grid grid-cols-2 items-center justify-center bg-gray-200 py-4 px-4">
                    <h2 className='text-3xl font-semibold'>View Why Choose Us</h2>
                    <div className="flex items-center justify-center gap-4 ms-9">
                        <button onClick={() => setshowfilter(!showfilter)} type="button" className='bg-blue-400 rounded-lg p-3'>

                            {showfilter ? (
                                <MdFilterAltOff className="text-white text-2xl" />
                            ) : (
                                <FiFilter className="text-white text-2xl" />
                            )}
                        </button>
                        <button onClick={changeStatus} type="button" className='bg-green-700 py-3 rounded-lg text-2xl text-white font-medium px-8'>Change Status</button>
                        <button onClick={deletewhychooseus} type="button" className='bg-red-600 py-3 px-9 text-2xl font-medium rounded-lg text-white'>Delete</button>
                    </div>
                </div>


                <div class=" ">
                    <table class="w-full text-md text-center text-gray-500 dark:text-gray-400">
                        <thead class=" text-md text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" class=" py-4 flex items-center justify-center gap-2.5">
                                    <input
                                        type="checkbox"
                                        name=""
                                        id=""
                                        onChange={checkeddAll}
                                        checked={
                                            checkedvalue.length == whychooseus.length &&
                                                whychooseus.length > 0
                                                ? "checked"
                                                : ""
                                        }
                                    />
                                    Title
                                </th>
                                <th scope="col" class=" py-3">
                                    Image
                                </th>
                                <th scope="col" class=" py-3">
                                    Description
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
                            {whychooseus.length > 0
                                ? whychooseus.map((item, index) => {
                                    return (
                                        <tr
                                            key={index}
                                            class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                                        >
                                            <td
                                                scope='col'
                                                class=" py-9 me-8 font-medium text-gray-900 dark:text-white flex items-center justify-center gap-2.5"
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
                                                {item.title}
                                            </td>
                                            <td class=" py-4 ml-3" scope='col'>
                                                <img src={imagepath + item.image} alt="" className='w-25 rounded-lg' />
                                            </td>
                                            <td class=" py-4" scope='col'>
                                                {item.description?.length >= 30 ? item.description.substring(0, 35) + "..." : item.description}
                                            </td>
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
                                                    to={`/why-choose-us/update/${item._id}`}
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
