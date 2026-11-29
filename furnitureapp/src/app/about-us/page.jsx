import Link from 'next/link'
import React from 'react'
import { FaRegFaceSmile } from "react-icons/fa6";
import { BsHouseDoor } from "react-icons/bs";
import { FiUsers } from "react-icons/fi";
import AboutUs from '../components/AboutComponent/AboutUs';


export default function page() {
  return (
    <>

      <div className="py-6">
        <div className="max-w-[1320px] mx-auto px-5">
          <h1 className='text-3xl font-bold text-center'>About Us</h1>

          <nav className="flex justify-center items-center border-b py-5" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-2 rtl:space-x-reverse">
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
                  <a href="#" className="text-sm font-medium ms-2 text-[#c09578]">About Us</a>
                </div>
              </li>

            </ol>
          </nav>


          <section className="py-9 text-black">
            <figure className='w-full'>
              <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/983cc349-1718-4290-b7cd-c8eb20459536-1671213069.jpg" alt="" className='w-full' />
            </figure>
            <h2 className='text-3xl font-bold text-center my-3'>Welcome To The Trusted Monsta Furniture</h2>
            <p className='text-center '>
              We started [Your Furniture Brand Name] with a simple yet profound vision: to create furniture that not only looks beautiful but also enriches everyday living through superior craftsmanship and thoughtful innovation. Every piece in our collection, from our cozy sofas to our elegant dining sets, is meticulously crafted using so many materials, and process such as responsibly sourced hardwoods, artisanal techniques, sustainable practices to ensure unparalleled quality and durability. We believe your home should be a reflection of your unique style and a sanctuary of comfort, which is why we're dedicated to offering a diverse range of furniture that blends timeless aesthetics with modern functionality. Explore our collection and discover how we can help you create spaces you'll love for years to come.
            </p>
          </section>
          <section className="py-4">
            <h1 className='text-2xl font-bold text-center'>Why Choose Us ?</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 sm:grid-cols-2 gap-6 mt-6">
              <div className="max-w-sm bg-white rounded-lg shadow-sm dark:bg-gray-800 flex items-center justify-center p-4 flex-col gap-3 ">
                <FaRegFaceSmile className='text-[#c09578] text-5xl' />
                <h5 className=" text-sm font-bold tracking-tight text-gray-900 dark:text-white">Creative Design</h5>
                <p className="font-normal text-gray-700 dark:text-gray-400 text-center">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
              </div>
              <div className="max-w-sm bg-white rounded-lg shadow-sm dark:bg-gray-800 flex p-4 items-center justify-center gap-3 flex-col  ">
                <BsHouseDoor className='text-[#c09578] text-5xl ' />
                <h5 className="text-sm font-bold tracking-tight text-gray-900 dark:text-white">100% Money Back Guarantee</h5>
                <p className="font-normal text-gray-700 dark:text-gray-400 text-center">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
              </div>
              <div className=" bg-white rounded-lg shadow-sm dark:bg-gray-800 flex flex-col items-center justify-center gap-3 p-4 ">
                <FiUsers className='text-5xl text-[#c09578]' />
                <h5 className="text-sm font-bold tracking-tight text-gray-900 dark:text-white">Online Support 24/7</h5>
                <p className="font-normal text-gray-700 dark:text-gray-400 text-center">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 sm:grid-cols-2 gap-6 mt-6">
              <div className="max-w-sm bg-white rounded-lg shadow-sm dark:bg-gray-800 flex items-center justify-center p-4 flex-col gap-3 ">
                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/dbfbc372-1550-40ef-a372-19566e1776b2-1671213170.jpg" className='' alt="" />
                <h5 className=" text-sm font-bold tracking-tight text-gray-900 dark:text-white">What Do We Do</h5>
                <p className="font-normal text-gray-700 dark:text-gray-400 text-center">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
              </div>

              <div className="max-w-sm bg-white rounded-lg shadow-sm dark:bg-gray-800 flex p-4 items-center justify-center gap-3 flex-col  ">
                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0eb1dffc-23c4-4a66-bb02-f5028e3658d3-1671213170.jpg" alt="" />
                <h5 className="text-sm font-bold tracking-tight text-gray-900 dark:text-white">Our Mission</h5>
                <p className="font-normal text-gray-700 dark:text-gray-400 text-center">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
              </div>
              <div className=" bg-white rounded-lg shadow-sm dark:bg-gray-800 flex flex-col items-center justify-center gap-3 p-4 ">
                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/028a3c98-0fb9-4fc0-8e7c-0076d254de41-1671213170.jpg" alt="" />
                <h5 className="text-sm font-bold tracking-tight text-gray-900 dark:text-white">History of Us</h5>
                <p className="font-normal text-gray-700 dark:text-gray-400 text-center">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>
              </div>
            </div>
          </section>
          <AboutUs />
        </div>
      </div>

    </>
  )
}
