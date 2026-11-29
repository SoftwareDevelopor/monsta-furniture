
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BsExclamationCircleFill, BsSearch } from 'react-icons/bs'
import { FiFilter } from 'react-icons/fi'
import { GrNext, GrPrevious } from 'react-icons/gr'
import { MdFilterAltOff } from 'react-icons/md'
import { TiTick } from 'react-icons/ti'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

export default function ContactEnquiry() {

    let [contactEnquiry, setContactEnquiry] = useState([])

    let [ChangeStatus, setChangeStatus] = useState(false)

    let [changestatus, setchangestatus] = useState(false)

    let [checkedvalue, setCheckedvalue] = useState([]);

    let [name, setname] = useState("")

    let [email, setemail] = useState("")

    let [showfilter, setshowfilter] = useState(false)

    let [phone_number, setphone_number] = useState("")

    let [subject, setsubject] = useState("")

    let [page, setPage] = useState(1)

    let limit = 15;

    let [totalPages, setTotalPages] = useState(1);

    let [replysendmessage, setreplysendmessage] = useState("")

    useEffect(() => {
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/enquiry/contact-enquiry/view", {
            name: name,
            email: email,
            phone_number: phone_number,
            subject: subject,
            page: page,
            limit: limit
        })
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                    setContactEnquiry(response.data._data)
                    setTotalPages(response.data.pagination.total_page)
                    setPage(response.data.pagination.page)
                }
                else {
                    toast.info(response.data.msg)
                    setContactEnquiry([])
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
                setContactEnquiry([])
            })
    }, [name, email, phone_number, subject, page, limit, ChangeStatus, changestatus])


    let checkeddAll = () => {
        if (checkedvalue.length === contactEnquiry.length) {
            setCheckedvalue([]);
        } else {
            let d = [];
            contactEnquiry.forEach((item) => {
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

    let contactenquirydelete = () => {
        if (checkedvalue.length > 0) {
            if (window.confirm("Are you sure that you want to delete this contact enquiry..?")) {
                axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/enquiry/contact-enquiry/delete", {
                    ids: checkedvalue
                }).then((response) => {
                    if (response.data.status == true) {
                        toast.success(response.data.msg)
                        setchangestatus(!changestatus)
                    }
                    else {
                        toast.info(response.data.msg)
                        setchangestatus(false)
                    }
                }).catch(() => {
                    toast.error("Somthing went wrong...!")
                    setchangestatus(false)
                })
            }
        }
    }

    let sendReplyMessage = (ReplyId) => {
        setChangeStatus(true)
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/enquiry/contact-enquiry/send-reply", {
            id: ReplyId,
            replymessage: replysendmessage,
            status: ChangeStatus
        }).then((response) => {
            if (response.data.status == true) {
                toast.success(response.data.msg)
                setChangeStatus(true)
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

    let searchfilter = (e) => {
        e.preventDefault()
        setname(e.target.name.value)
        setemail(e.target.email.value)
        setphone_number(e.target.phone_number.value)
        setsubject(e.target.subject.value)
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
                <Link to="/enquiry" className='text-blue-500 hover:text-blue-700'>Enquiry</Link>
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
                    name="name"
                    placeholder="Search by name..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="text"
                    name="email"
                    placeholder="Search by email..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="tel"
                    name="phone_number"
                    placeholder="Search by phone number..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                    type="text"
                    name="subject"
                    placeholder="Search by subject..."
                    className="border border-gray-300 rounded-lg ps-3 w-[300px] py-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button
                    type="submit"
                    className="bg-blue-500 w-12 h-12 rounded-lg cursor-pointer flex items-center justify-center"
                // Add onClick handler for search if needed
                >
                    <BsSearch className="text-xl" />
                </button>
            </form>


            <div className="border border-gray-300 rounded-lg m-[15px]">
                <div className="grid grid-cols-[80%_auto] items-center bg-gray-200 py-4 px-4">
                    <h2 className='text-3xl font-semibold'>Contact Enquiry</h2>
                    <div className="flex items-center justify-between">
                        <button type="button" className='bg-blue-400 rounded-lg p-3' onClick={() => setshowfilter(!showfilter)}>
                            {
                                showfilter == true ? <MdFilterAltOff className='text-white text-4xl' /> : <FiFilter className='text-white text-4xl' />
                            }
                        </button>
                        <button type="button" className='bg-red-600 py-3 px-9 text-2xl font-medium rounded-lg text-white' onClick={contactenquirydelete}>Delete</button>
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
                                            checkedvalue.length == contactEnquiry.length &&
                                                contactEnquiry.length > 0
                                                ? "checked"
                                                : ""
                                        }
                                    />
                                    Name
                                </th>
                                <th scope="col" class=" py-3">
                                    Email
                                </th>
                                <th scope="col" class=" py-3">
                                    Phone Number
                                </th>
                                <th scope="col" class=" py-3">
                                    Subject
                                </th>
                                <th scope="col" class=" py-3">
                                    Message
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
                                contactEnquiry.length > 0
                                    ? contactEnquiry.map((item, index) => {
                                        return (
                                            <tr
                                                key={index}
                                                class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600"
                                            >
                                                <td
                                                    scope='col'
                                                    class=" py-4 font-medium text-gray-900 dark:text-white flex items-center justify-center gap-2.5"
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
                                                <td class=" py-4" scope='col'>
                                                    {item.email}
                                                </td>
                                                <td class=" py-4" scope='col'>
                                                    {item.phone_number}
                                                </td>
                                                <td class=" py-4" scope='col'>{item.subject}</td>
                                                <td class=" py-4" scope='col'>{item.message}</td>
                                                <td class=" py-4" scope='col'>

                                                    {
                                                        item.status == true ?
                                                        <TiTick className='text-2xl text-green-600'/>
                                                            :
                                                        <BsExclamationCircleFill className='text-2xl text-red-600'/>
                                                    }
                                                </td>


                                                <td class=" py-4 px-3" className='flex flex-col items-center gap-1'>
                                                    <textarea onInput={(e) => setreplysendmessage(e.target.value)} name="replymessage" id="" cols="15" rows="3" className='border resize-none border-neutral-400 focus:outline-0 p-1'></textarea>
                                                    <button onClick={() => sendReplyMessage(item._id)} type="button" className='border bg-orange-800 p-1.5 rounded-md text-white mb-1.5'>Send Reply</button>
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
        </div>
    )
}
