import Link from 'next/link'
import React from 'react'
import ContactUsComponent from '../components/ContactUSComponent/ContactUsComponent';

export default function page() {
    return (
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 items-center gap-7">

            <nav className="flex flex-col py-[40px] justify-center gap-1.5 items-center border-b-[0.1px] border-b-[#dad7d7]">
                <h1 className='text-4xl font-serif font-["Playfair Display"] font-bold text-gray-900 dark:text-gray-700'>Contact Enquiry</h1>
                <ul className="flex items-center space-x-2 rtl:space-x-reverse list-none">
                    <li className="text-sm font-medium text-gray-900 hover:text-[#c09578] dark:text-gray-500">
                        <Link href="/">
                            Home
                        </Link>
                    </li>
                    <li className='flex items-center gap-2'>
                        <p className='text-sm font-medium text-gray-900 hover:text-[#c09578] dark:text-gray-500'>&gt;</p>
                        <h1 className='text-sm font-medium text-gray-900 hover:text-[#c09578] dark:text-gray-500'>Contact Enquiry</h1>

                    </li>

                </ul>

            </nav>
            <ContactUsComponent/>
        </div>
    )
}
