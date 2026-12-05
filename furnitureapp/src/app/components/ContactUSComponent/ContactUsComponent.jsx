'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { PiAddressBook } from "react-icons/pi";
import { MdOutlineEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

export default function ContactUsComponent() {
    let [company, setcompany] = useState({})
    

    let handleSubmitContactEnquiry = (e) => {
        e.preventDefault()
        let objectdata = {
            name: e.target.name.value,
            email: e.target.email.value,
            phone_number: e.target.phone_number.value,
            subject: e.target.subject.value,
            message: e.target.message.value,
        }
        axios.post(`${process.env.base_url}api/website/enquiry/contact-enquiry/create`, objectdata)
            .then((response) => {
                if (response.data.status == true) {
                    toast.success(response.data.msg)
                }
                else {
                    toast.info(response.data.msg)
                }
                objectdata.name = ""
                objectdata.email = ""
                objectdata.phone_number = ""
                objectdata.subject = ""
                objectdata.message = ""
            }).catch(() => {
                toast.error("Something went wrong...!")
                objectdata.name = ""
                objectdata.email = ""
                objectdata.phone_number = ""
                objectdata.subject = ""
                objectdata.message = ""
            })
    }


    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/company-profile/view-company-profile`, {
            name: "Monsta Furniture"
        }).then((response) => {
            if (response.data.status == true) {
                setcompany(response.data._data)
            }
            else {
                setcompany({})
            }
        }).catch(() => {
            setcompany({})
        })
    }, [])

    return (
        <>
            <div className="grid grid-cols-2 justify-between gap-3.5 text-black">
                <div className=' flex flex-col gap-1'>
                    <h2 className='text-lg py-5 mb-5 leading-5 font-extrabold border-b border-b-[#d1d0d0] font-serif font-["Playfair Display"]'>Contact Us</h2>
                    <div className="flex items-center gap-1 py-3.5 border-b border-b-[#cfcdcd] text-sm text-[#939393]">
                        <PiAddressBook className='text-md' />
                        <p className='text-md font-semibold'>Address: </p>
                        <p className='text-md'>{company?.post_office},{company?.district}-{company?.PIN_Code},{company?.state},{company?.country}</p>
                    </div>
                    <div className="flex items-center gap-2 py-3.5 border-b border-b-[#cfcdcd] text-sm text-[#939393]">
                        <FaPhoneAlt className='text-md' />
                        <p className='text-md'> {company?.mobile_number} </p>
                    </div>
                    <div className="flex items-center gap-2 py-3.5 text-sm text-[#939393]">
                        <MdOutlineEmail className='text-md' />
                        <p className='text-md'> {company?.email} </p>
                    </div>

                </div>
                <div className="">
                    <h1 className='text-xl py-3 mb-3 leading-6 font-bold font-serif'>Tell Us Your Question </h1>
                    {/* <ContactUsComponent />
                     */}
                    <form onSubmit={handleSubmitContactEnquiry}>
                        <div className='mb-4'>
                            <label className='block text-sm font-medium mb-2' htmlFor='name'>Your Name (*required)</label>
                            <input type='text' id='name' name='name' className='w-full py-3 ps-2 border rounded border-[#d2d1d1] focus:outline-0' placeholder='Enter your name' />
                        </div>
                        <div className='mb-4'>
                            <label className='block text-sm font-medium mb-2' htmlFor='email'>Your Email (*required)</label>
                            <input type='email' id='email' name='email' className='w-full py-3 ps-2 border rounded border-[#d2d1d1] focus:outline-0' placeholder='Enter your email' />
                        </div>
                        <div className='mb-4'>
                            <label className='block text-sm font-medium mb-2' htmlFor='mobile_number'>Your Mobile Number (*required)</label>
                            <input type="tel" name="phone_number" id="phone_number" className='w-full py-3 ps-2 border-[#d2d1d1] focus:outline-0 border rounded' placeholder='Enter your mobile number' />
                        </div>

                        <div className='mb-4'>
                            <label className='block text-sm font-medium mb-2' htmlFor='mobile_number'>Subject (*required)</label>
                            <input type="tel" name="subject" id="mobile_number" className='w-full py-3 ps-2 border-[#d2d1d1] focus:outline-0 border rounded' placeholder='Enter your mobile number' />
                        </div>

                        <div className='mb-4'>
                            <label className='block text-sm font-medium mb-2' htmlFor='mobile_number'>Your Message (*required)</label>
                            <textarea name="message" className='border resize-none w-full py-3 ps-2 border-[#d2d1d1] focus:outline-0 rounded' id="" rows="6"></textarea>
                        </div>

                        <button type="submit" className='py-2 w-32 rounded-4xl bg-red-900 text-center dark:bg-orange-400'>Send Message</button>

                    </form>

                </div>

            </div>
        </>
    )
}
