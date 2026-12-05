'use client'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function FAQ() {
  let [show, setShow] = useState("");

    let [faqdata, setfaqdata] = useState([])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/faq/view`)
            .then((response) => {
                if (response.data.status == true) {
                    setfaqdata(response.data._data)
                }
                else {
                    setfaqdata([])
                }
            }).catch(() => {
                setfaqdata([])
            })
    }, [])

    return (
        <>
            <div className='p-5 grid grid-cols-1 gap-5 flex-col items-center justify-center'>
                {
                    faqdata.length > 0
                        ?
                        faqdata.map((items, index) => {
                            return (
                                <div className='border rounded-md shadow-md ' key={index}>
                                    <h2 className='text-xl text-white font-semibold bg-[#654110] p-2 cursor-pointer relative' onClick={() => setShow(items?._id)}>{items?.question}
                                        <span className='absolute right-5 '>{items?._id == show ? '-' : '+'}</span>
                                    </h2>
                                    <p className={`text-gray-600 mt-2 p-2 ${items?._id == show ? 'block' : 'hidden'}`}>{items?.answer}</p>
                                </div>

                            )
                        })
                        :
                        <></>
                }

            </div>
        </>
    )
}
