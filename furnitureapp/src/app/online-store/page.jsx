import Link from 'next/link'
import React from 'react'
import '@/app/assets/css/style.css'
import OnlineStoreSection from '../components/OnlineStoreSection/OnlineStoreSection'


export default async function page() {

    return (
        <>
            <nav className=" mx-auto text-center flex justify-center items-center max-w-[1320px] border-b border-b-gray-200 py-[30px] bg-white text-black" aria-label="Breadcrumb">
                <ul className="inline-flex items-center space-x-2 rtl:space-x-reverse list-none ">
                    <li className="inline-flex items-center">
                        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400">
                            Home
                        </Link>
                    </li>
                    <li>
                        <div className="flex items-center">
                            <svg className="rtl:rotate-180 w-3 h-3 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                            </svg>
                            <a href="#" className="text-sm font-medium ms-2 text-[#c09578]">Online Store</a>
                        </div>
                    </li>

                </ul>
            </nav>

            <OnlineStoreSection/>

        </>
    )
}
