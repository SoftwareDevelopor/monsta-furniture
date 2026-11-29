import React from 'react'
import Link from 'next/link'

import LoginRegister from '../components/LoginComponent/LoginRegister';

export default function page() {


  return (
    <>

      <div className="py-6 text-black">
        <div className="max-w-[1320px] mx-auto px-3">
          <h1 className='text-3xl font-bold text-center'>My Account</h1>
          <nav className="flex justify-center items-center border-b py-5" aria-label="Breadcrumb">
            <ul className="inline-flex items-center space-x-2 rtl:space-x-reverse list-none">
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
                  <a href="#" className="text-sm font-medium ms-2 text-[#c09578]">My Account</a>
                </div>
              </li>

            </ul>
          </nav>
          <div className='grid md:grid-cols-2 grid-cols-1 gap-9 my-6'>
            <LoginRegister/>
          </div>
        </div>
      </div>

    </>
  )
}
