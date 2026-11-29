import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

export default function AddFAQs() {

    let { id } = useParams()

    let router = useNavigate()
    let [faqs,setfaqs]=useState({})

    useEffect(()=>{
        axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/faq/detail-faq",{id:id})
        .then((response)=>{
            if(response.data.status==true){
                toast.success(response.data.msg)
                setfaqs(response.data._data)
            }
            else{
                toast.info(response.data.msg)
                setfaqs({})
            }
        }).catch(()=>{
            toast.error("Something went wrong...!")
        })
    },[id])

    var apiurl
    if (id) {
        apiurl = `https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/faq/update-faq/${id}`
    }
    else {
        apiurl = "https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/faq/create-faq"
    }
    let handleSubmitFAQ = (e) => {
        e.preventDefault()
        axios.post(apiurl, {
            question: e.target.question.value,
            answer: e.target.answer.value,
            order: e.target.order.value
        })
            .then((response) => {
                if (response.data.status == true) {
                    router('/faq/view')
                    toast.success(response.data.msg)
                }
                else {
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
    }

    return (

        <div>
            <h3 className='text-lg border-b border-gray-400 py-3 mb-3'>Home/
                <Link to="/faq/add" className='text-blue-500 hover:text-blue-700'>FAQ</Link>
                <span>{id?"/Update":"/Add"}</span>
            </h3>

            <div className='mx-9 border border-black rounded-lg my-9'>
                <div className='bg-gray-200 rounded-lg border-b py-4 px-4'>
                    <h2 className='text-3xl font-semibold'>{id?"Update":"Add"} FAQ
                    </h2>
                </div>
                <form onSubmit={handleSubmitFAQ} className=" p-3 col  justify-between gap-2">
                    <div className="">
                        <div className="">
                            <label htmlFor="Question">Question </label>
                            <input type="text" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3' name="question" id="" defaultValue={faqs?.question} />
                        </div>
                        <div className="">
                            <label htmlFor="Answer">Answer</label>
                            <textarea defaultValue={faqs?.answer} name="answer" className='w-full text-gray-400 shadow-sm rounded-lg border p-2 my-3' id=""></textarea>
                        </div>
                        <div className="">
                            <label htmlFor="Order">Order</label>
                            <input type="number" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3' name="order" id="" defaultValue={faqs?.order}/>
                        </div>
                    </div>
                    <button type="submit" className='py-3 px-4 text-lg font-semibold bg-purple-600 rounded-md my-3'>{id?"Update":"Add"} FAQ</button>
                </form>
            </div>
        </div>
    )
}
