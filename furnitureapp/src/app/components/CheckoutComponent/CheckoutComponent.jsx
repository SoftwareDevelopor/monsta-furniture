'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import CheckoutListingComponents from '../checkoutComponentLists/CheckoutListingComponents'
import { RiInfoCardLine } from 'react-icons/ri'
import { LiaShippingFastSolid } from 'react-icons/lia'
import { IoReceipt } from 'react-icons/io5'

export default function CheckoutComponent() {

    let [count,setcount]=useState(1)

    return (
        <>
            <h1 className="text-3xl font-semibold text-center text-black">
                Checking Out
            </h1>
            <nav
                className="flex justify-center items-center border-b py-3"
                aria-label="Breadcrumb"
            >
                <ol className="inline-flex items-center space-x-2 rtl:space-x-reverse">
                    <li className="inline-flex items-center">
                        <Link
                            href="/"
                            className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <div className="flex items-center">
                            <svg
                                className="rtl:rotate-180 w-3 h-3 text-gray-400"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 6 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="m1 9 4-4-4-4"
                                />
                            </svg>
                            <p
                                className="text-sm font-medium ms-2 text-[#c09578]"
                            >
                                Checking Out
                            </p>
                        </div>
                    </li>
                </ol>
            </nav>
            <div className=" max-w-[1100px] w-full mx-auto p-3">
                <ol className="flex items-center gap-3 flex-wrap text-sm font-medium text-center sm:p-4 ">
                    <li className="flex items-center gap-2 text-[18px] cursor-pointer text-gray-600 active:visible">
                        <span className='w-[50px] h-[50px] border rounded-full flex items-center justify-center border-gray-400 hover:border-gray-500'>
                            <IoReceipt className='text-3xl text-[#c09578] hover:text-[#bb6f3b]' />
                        </span>
                        Billing Info
                        <svg className="w-5 h-5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m7 16 4-4-4-4m6 8 4-4-4-4" /></svg>
                    </li>
                    <li className="flex items-center gap-2 text-[18px] text-gray-600 cursor-pointer" >
                        <span className='w-[50px] h-[50px] border rounded-full flex items-center justify-center border-gray-400 hover:border-gray-500'>
                            <LiaShippingFastSolid className='text-3xl text-[#c09578] hover:text-[#bb6f3b]' />
                        </span>
                        Shipping Info
                        <svg className="w-5 h-5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m7 16 4-4-4-4m6 8 4-4-4-4" /></svg>
                    </li>
                    <li className="flex items-center gap-2 text-gray-600 cursor-pointer text-[18px]" >

                        <span className='w-[50px] h-[50px] border rounded-full flex items-center justify-center border-gray-400 hover:border-gray-500'>

                            <RiInfoCardLine className='text-3xl text-[#c09578] hover:text-[#bb6f3b]' />
                        </span>

                        Ordered Product Info
                    </li>
                </ol>
                <CheckoutListingComponents count={count} setcount={setcount} />
                
            </div>

        </>

    )
}
