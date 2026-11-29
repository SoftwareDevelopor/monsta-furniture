'use client'
import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaCcPaypal, FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { RiMastercardFill, RiVisaLine } from "react-icons/ri";

export default function Footer() {

  let [company, setcompany] = useState({})

  let [topratedroducts, settopratedproducts] = useState([])
  let [productimage, setproductimage] = useState("")
  // let [length] = useState([0, 1, 2, 4, 5, 7, 54, 51, 45])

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

  useEffect(() => {
    axios.post(`${process.env.base_url}api/website/products/top-rated-products`)
      .then((response) => {
        if (response.data.status == true) {
          settopratedproducts(response.data._data)
          setproductimage(response.data.imagePath)
        }
        else {
          settopratedproducts([])
        }
      }).catch(() => {
        settopratedproducts([])
      })
  }, [])

  //   let clickonme = (e) => {
  //     e.preventDefault()
  //     length.sort((a,b)=>{
  //       console.log("a= ",a)
  //       console.log("b= ",b)
  // Footer.jsx:49 a=  1
  // Footer.jsx:50 b=  0
  // Footer.jsx:49 a=  2
  // Footer.jsx:50 b=  1
  // Footer.jsx:49 a=  4
  // Footer.jsx:50 b=  1
  // Footer.jsx:49 a=  4
  // Footer.jsx:50 b=  2
  // Footer.jsx:49 a=  5
  // Footer.jsx:50 b=  2
  // Footer.jsx:49 a=  5
  // Footer.jsx:50 b=  4
  // Footer.jsx:49 a=  7
  // Footer.jsx:50 b=  2
  // Footer.jsx:49 a=  7
  // Footer.jsx:50 b=  5
  // Footer.jsx:49 a=  54
  // Footer.jsx:50 b=  4
  // Footer.jsx:49 a=  54
  // Footer.jsx:50 b=  7
  // Footer.jsx:49 a=  51
  // Footer.jsx:50 b=  4
  // Footer.jsx:49 a=  51
  // Footer.jsx:50 b=  7
  // Footer.jsx:49 a=  51
  // Footer.jsx:50 b=  54
  // Footer.jsx:49 a=  45
  // Footer.jsx:50 b=  5
  // Footer.jsx:49 a=  45
  // Footer.jsx:50 b=  54
  // Footer.jsx:49 a=  45
  // Footer.jsx:50 b=  51
  //     })
  //   }

  return (
    <>

      <footer className="w-full py-9 px-3 bg-white">
        <div className="max-w-[1320px] mx-auto">
          <div className="grid lg:grid-cols-4 grid-cols-1 justify-between border-b border-gray-300 text-black pb-5">
            <div>
              <h1 className='font-bold text-2xl mb-3'>Contact Us</h1>
              <p className='text-gray-500 mt-2 text-wrap'>Address: {company.post_office},{company.district}-{company.PIN_Code},{company.state},{company.country}</p>
              <p className='text-gray-500 mt-2'>Phone: {company.mobile_number}</p>
              <p className='text-gray-500 mt-2'>Email: {company.email}</p>
              <div className="flex gap-2 my-3">
                <Link href={''}>
                <div className="w-10 h-10 rounded-full border flex justify-center border-gray-300 items-center">
                  <FaFacebookF className='text-xl text-gray-400' />
                </div>
                </Link>
                <Link href={''}> 
                <div className="w-10 h-10 rounded-full border flex justify-center border-gray-300 items-center">
                  <FaInstagram className='text-xl text-gray-400' />
                </div>
                </Link>
                <Link href={''}>
                
                <div className="w-10 h-10 rounded-full border flex justify-center border-gray-300 items-center">
                  <FaTwitter className='text-xl text-gray-400' />
                </div>
                </Link>
                <Link href={''}>
                
                <div className="w-10 h-10 rounded-full border flex justify-center border-gray-300 items-center">
                  <FaLinkedinIn className='text-xl text-gray-400' />
                </div>
                </Link>
                <Link href={''}>
                
                <div className="w-10 h-10 rounded-full border flex justify-center border-gray-300 items-center">
                  <FaYoutube className='text-xl text-gray-400' />
                </div>
                </Link>
                <Link href={''}>
                
                <div className="w-10 h-10 rounded-full border flex justify-center border-gray-300 items-center">
                  <FaTelegram className='text-xl text-gray-400' />
                </div>
                </Link>
              </div>
            </div>
            <div>
              <h1 className='font-bold text-2xl mb-3'>Information</h1>
              <ul className='grid gap-2 flex-col'>
                <li className='text-gray-500'><Link href={'/about-us'}>About Us</Link></li>
                <li className='text-gray-500'>
                  <Link href={'/contact-us'}> Contact Us</Link></li>
                <li className='text-gray-500'><Link href={'/frequently-question'}>Frequently Questions</Link></li>
              </ul>
            </div>
            <div >
              <h1 className='font-bold text-2xl mb-3'>My Account</h1>
              <ul className='grid gap-2 flex-col'>
                <li className='text-gray-500'><Link href={'/my-dashboard'}>My Dashboard</Link></li>
                <li className='text-gray-500'>Wishlist</li>
                <li className='text-gray-500'><Link href={'/cart'}>Cart</Link></li>
                <li className='text-gray-500'><Link href={'/checkout'}>Checkout</Link></li>
              </ul>
            </div>
            <div >
              <h1 className='font-bold text-2xl mb-3'>Top Rated Products</h1>
              {/* <button className='border text-black' onClick={clickonme}>Click</button> */}
              <div className="grid grid-cols-1 items-center gap-3">

                {
                  [...topratedroducts].sort(() => 0.5 - Math.random()).slice(0, 2).map((toprateditem) => {

                    return (

                      <Link key={toprateditem._id} href={`/product-details/${toprateditem?.slug}`} className="flex items-center bg-neutral-primary-soft p-2 rounded-base shadow-sm w-[350px] h-[120px] gap-3 md:gap-0">
                        <img className="rounded-base w-[100px]" src={productimage + toprateditem?.image} alt={toprateditem?.image} title={toprateditem?.image} />
                        <div className="flex flex-col justify-between md:p-4 leading-normal">
                          <h5 className="text-base font-light tracking-tight ">{toprateditem?.sub_sub_category_ids.map(v => v.name)}</h5>
                          <p className="text-lg text-[#1c65b3] hover:text-[#c09578] font-semibold playfair-display">{toprateditem?.name}</p>
                          <p className='text-[#c09578] font-medium'>Rs. {toprateditem?.sell_price}</p>
                        </div>
                      </Link>

                    )
                  })
                }
              </div>

            </div>
          </div>
          <div className="border-b border-gray-300 py-4">
            <ul className="flex items-center justify-center gap-5 text-gray-500">
              <li> <Link href='/' className='inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400'> Home</Link></li>
              <li><Link href='/online-store' className='inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400'>Online Store</Link></li>
              <li> <Link href='/privacy-policy' className='inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400'>Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="flex flex-col items-center justify-center py-8">
            <p className='text-gray-500'>All rights reserved by Furniture | &copy; 2025.</p>
            <div className="flex gap-2 mt-3">
              <div className=" w-18 rounded-lg flex items-center justify-center px-2 bg-gray-200">
                <RiVisaLine className='text-blue-600 text-[40px]' />
              </div>
              <div className=" w-18 px-2 bg-gray-200  rounded-lg flex items-center justify-center">
                <RiMastercardFill className='text-red-500 text-[40px]' />
              </div>
              <div className=" w-18 px-2 bg-gray-200  rounded-lg flex items-center justify-center">
                <FaCcPaypal className='text-blue-500 text-3xl' />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
