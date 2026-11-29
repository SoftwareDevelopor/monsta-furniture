
import React from 'react'
import FAQ from '../components/FAQComponent/FAQ'


export default function page() {
    
    return (
        <>

            <div className="max-w-[1320px] mx-auto ">
                <h1 className='text-3xl font-semibold text-center'>Frequently Questions</h1>
                <nav className="flex justify-center items-center border-b py-3" aria-label="Breadcrumb">
                    <ol className="inline-flex items-center space-x-2 rtl:space-x-reverse">
                        <li className="inline-flex items-center">
                            <a href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400">
                                Home
                            </a>
                        </li>
                        <li>
                            <div className="flex items-center">
                                <svg className="rtl:rotate-180 w-3 h-3 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                                </svg>
                                <span className="text-sm font-medium ms-2 text-[#c09578]">Frequently Questions</span>
                            </div>
                        </li>
                    </ol>
                </nav>

                {/* FAQs content goes here */}
                <div>
                    <FAQ/>
                </div>
            </div>

        </>
    )
}
