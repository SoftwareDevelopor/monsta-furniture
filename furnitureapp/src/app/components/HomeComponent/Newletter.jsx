'use client'
import axios from 'axios'
import React from 'react'
import { toast } from 'react-toastify'

export default function Newletter() {

    let handleSubscribe = (e) => {
        e.preventDefault()
        let Email=e.target.email.value
        axios.post(`${process.env.base_url}api/website/enquiry/newsletter/subscribe`, {
            email:Email
        })
            .then((response) => {
                if(response.data.status==true){
                    toast.success(response.data.msg)
                    e.target.email.value=""
                }
                else{
                    toast.info(response.data.msg)
                }
            }).catch(() => {
                toast.error("Something went wrong...!")
            })
    }

    return (
        <>

            <section className="bg-[#f8f9f9] text-gray-800 py-9">
                <div className="max-w-[900px] mx-auto">
                    <div className="grid grid-cols-1 items-center gap-7 text-center">
                        <h1 className='text-3xl font-extrabold'>Our Newsletter</h1>
                        <p>Get E-mail updates about our latest shop and special offers.</p>
                        <form onSubmit={handleSubscribe} className=" grid sm:grid-cols-[70%_auto] grid-cols-1 items-center my-5">

                            <input type="email" name="email" id="" placeholder='Email Address...' className='py-3 ps-3 border bg-[#f8f9f9] rounded-sm' />
                            <button type="submit" className='py-3 px-9 border bg-[#c09578] group hover:bg-black hover:text-white rounded-sm'>Subscribe</button>

                        </form>
                    </div>
                </div>
            </section>

        </>
    )
}
