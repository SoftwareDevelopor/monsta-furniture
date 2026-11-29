import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BsExclamationCircleFill, BsSearch } from 'react-icons/bs'
import { FaPen } from 'react-icons/fa'
import { FiFilter } from 'react-icons/fi'
import { GrNext, GrPrevious } from 'react-icons/gr'
import { MdFilterAltOff } from 'react-icons/md'
import { TiTick } from 'react-icons/ti'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

export default function ViewFAQs() {

    let [faqs, setfaqs] = useState([])

    let [showfilter, setshowfilter] = useState(false)

    let [ChangeStatus, setChangeStatus] = useState(false)

    let [question, setquestion] = useState("")

    let [answer, setanswer] = useState("")

    let [checkedvalue, setCheckedvalue] = useState([]);

    let [page, setPage] = useState(1)

    let limit = 15;

    let [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/faq/view-faq", {
            page: page,
            limit: limit,
            question,
            answer
        }).then((response) => {
            if (response.data.status == true) {
                setfaqs(response.data._data)
                toast.success(response.data.msg)
                setTotalPages(response.data.pagination.total_page)
                setPage(response.data.pagination.page)
            }
            else {
                toast.info(response.data.msg)
                setfaqs([])
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
        })
    }, [limit, page, question, answer, ChangeStatus])

    let checkeddAll = () => {
        if (checkedvalue.length === faqs.length) {
            setCheckedvalue([]);
        } else {
            let d = [];
            faqs.forEach((item) => {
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

    let changeStatusFAQ = () => {
        setChangeStatus(!ChangeStatus)
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/faq/change-status-faq", {
            ids: checkedvalue,
            status: ChangeStatus
        }).then((response) => {
            if (response.data.status == true) {
                toast.success(response.data.msg)
                setCheckedvalue([])
            }
            else {
                toast.info(response.data.msg)
            }
        }).catch(() => {
            toast.error("Something went wrong...!")
        })
    }

    let deleteFAQs = () => {
        if (checkedvalue.length > 0) {
            if (window.confirm("Are you sure want to delete these FAQs ?")) {
                axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/faq/delete-faq", {
                    ids: checkedvalue,
                })
                    .then((response) => {
                        if (response.data.status == true) {
                            toast.success(response.data.msg)
                            setChangeStatus(!ChangeStatus)
                            setCheckedvalue([])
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
            alert("Please select at least one faq...!")
        }
    }

    let searchfilter = (e) => {
        e.preventDefault()
        setquestion(e.target.question.value)
        setanswer(e.target.answer.value)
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
                <Link to="/faq/add" className='text-blue-500 hover:text-blue-700'>FAQ</Link>
                <span>/View</span>
            </h3>

            <form
                action=""
                onSubmit={searchfilter}
                className={`items-center flex-wrap p-3 rounded-lg border-[0.1px] border-gray-400 gap-2 ${showfilter ? "flex" : "hidden"
                    } mx-5`}
                autoComplete="off"
            >
                <input
                    type="text"
                    name="question"
                    placeholder="Search by question..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="text"
                    name="answer"
                    placeholder="Search by answer..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                    type="submit"
                    className="bg-blue-500 w-12 h-12 rounded-lg cursor-pointer flex items-center justify-center"
                >
                    <BsSearch className="text-xl" />
                </button>
            </form>
            <div className="border border-gray-300 rounded-lg m-7">
                <div className="grid grid-cols-[70%_auto] items-center justify-center bg-gray-200 py-4">
                    <h2 className='text-2xl font-semibold'>View FAQ</h2>
                    <div className="flex items-center justify-between gap-1.5 mx-3">
                        <button type="button" className='bg-blue-400 rounded-lg p-2.5' onClick={() => setshowfilter(!showfilter)}>
                            {
                                showfilter == true ? <MdFilterAltOff className='text-white text-xl' /> : <FiFilter className='text-white text-xl' />
                            }
                        </button>
                        <button onClick={changeStatusFAQ} type="button" className='bg-green-700 py-2 rounded-lg text-md text-white font-medium px-5'>Change Status</button>
                        <button onClick={deleteFAQs} type="button" className='bg-red-600 py-2 px-6 text-md font-medium rounded-lg text-white'>Delete</button>
                    </div>
                </div>

                <div class="">
                    <table class="w-full text-md text-gray-500 dark:text-gray-400">
                        <thead class=" text-md text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" class=" py-3 flex items-center justify-center gap-2">
                                    <input
                                        type="checkbox"
                                        name=""
                                        id=""
                                        onChange={checkeddAll}
                                        checked={
                                            checkedvalue.length == faqs.length &&
                                                faqs.length > 0
                                                ? "checked"
                                                : ""
                                        }
                                    />
                                    Question
                                </th>
                                <th scope="col" class=" py-3">
                                    Answer
                                </th>
                                <th class=" py-3" scope='col'>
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
                            {
                                faqs.length > 0
                                    ? faqs.map((item, index) => {
                                        return (
                                            <tr
                                                key={index}
                                                class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                                            >
                                                <td
                                                    scope='col'
                                                    class=" py-3 font-medium text-gray-900 dark:text-white flex items-center justify-center gap-2"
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
                                                    {item.question}
                                                </td>
                                                <td class=" py-3" scope='col' >
                                                    {item.answer}
                                                </td>

                                                <td class=" py-3" scope='col'>
                                                    {item.order}
                                                </td>
                                                <td class=" py-3" scope='col'>

                                                    {
                                                        item.status == true ?
                                                            <button type="button" className='bg-red-500 px-3 py-1 rounded-lg text-white'>"Deactivate"</button>
                                                            :
                                                            <button type="button" className='bg-green-500 px-3 py-1 rounded-lg text-white'>Activate</button>
                                                    }
                                                </td>


                                                <td class=" p-3 " className='flex flex-col items-center gap-1'>
                                                    <Link
                                                        to={`/faq/update/${item._id}`}
                                                        class="font-medium text-blue-600 dark:text-blue-500 flex items-center justify-center w-8 h-8 rounded-full border"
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
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-[30%_auto] items-center gap-9">
                        <div class="flex items-center gap-3 ">
                            <input id="vue-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <label for="vue-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Question</label>
                        </div>

                        <ul className='grid grid-cols-4 text-md gap-7 justify-between items-center'>
                            <li>Answer</li>

                            <li>Order</li>
                            <li>Status</li>
                            <li>Action</li>
                        </ul>

                    </li>
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-[30%_auto] items-center gap-9">
                        <div class="flex items-center gap-9">
                            <input id="react-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                        </div>

                        <ul className='grid grid-cols-4 text-md justify-center items-center'>
                            <li className='text-gray-400'>
                                Lorem ipsum dolor, sit amet consectetur adipisicing elit. A repellendus sunt animi adipisci? Nulla ex tempore dolores incidunt, ipsam sapiente nam animi molestiae? Debitis consequuntur sit ea cupiditate. Enim, labore!
                            </li>

                            <li>1</li>
                            <li>
                                <button type="button" className='bg-green-400 py-3 px-8 rounded-md text-md'>Active</button>
                            </li>
                            <li>
                                <button type="button" className='bg-blue-800 w-[60px] h-[60px] rounded-full flex justify-center items-center'><FaPen className='text-2xl text-white' /></button>
                            </li>
                        </ul>

                    </li>
                    <li class="w-full border-gray-200 rounded-t-lg dark:border-gray-600 py-3 px-4 grid grid-cols-[30%_auto] items-center gap-9">
                        <div class="flex items-center gap-9">
                            <input id="react-checkbox" type="checkbox" value="" class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500" />
                            <label for="react-checkbox" class="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Neil Sims</label>
                        </div>

                        <ul className='grid grid-cols-4 text-md justify-center items-center'>
                            <li className='text-gray-400'>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, animi placeat. Sunt nemo explicabo impedit alias iste magnam dolore aperiam error, inventore, minus soluta recusandae nihil earum sit quia odio!
                            </li>

                            <li>1</li>
                            <li>
                                <button type="button" className='bg-green-400 py-3 px-8 rounded-md text-md'>Active</button>
                            </li>
                            <li>
                                <button type="button" className='bg-blue-800 w-[60px] h-[60px] rounded-full flex justify-center items-center'><FaPen className='text-2xl text-white' /></button>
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

        </div >
    )
}
