"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../slice/UserSlice';
import { useRouter } from 'next/navigation';
import { BsSearch } from 'react-icons/bs';
import axios from 'axios';
import { FaBarsStaggered } from 'react-icons/fa6';
import { RxCross1 } from 'react-icons/rx';

export default function Header() {

    let router = useRouter()

    let [count, setcount] = useState(false)

    let [show, setshow] = useState("")

    let [showpages, setshowpages] = useState(null)

    let [showsubsubcat, setshowsubsubcat] = useState("")

    let mycartlength = useSelector((store) => store.cart.cart)

    let [inputvisible, setinputvisible] = useState(false)

    let [companylogo, setcompanylogo] = useState("")

    let [company, setcompany] = useState({})

    let [categories, setcategories] = useState([])

    let [subcategory, setsubcategory] = useState([])

    let [subsubcategory, setsubsubcategory] = useState([])

    let [pages] = useState([
        {
            id: 1,
            item: "About Us",
            href: "/about-us"
        },
        {
            id: 2,
            item: "Cart",
            href: "/cart"
        },
        {
            id: 3,
            item: "Checkout",
            href: "/checkout"
        },
        {
            id: 4,
            item: "Frequently Asked Questions",
            href: "/frequently-question"
        },
    ])

    let isregistereduser = useSelector((store) => store.userdetails.token)

    let dispatch = useDispatch()
    let Logout = () => {
        dispatch(logout())
        router.push('/login-register')
    }

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/company-profile/view-company-profile`, {
            name: "Monsta Furniture"
        }).then((response) => {
            if (response.data.status == true) {
                setcompanylogo(response.data.imagepath)
                setcompany(response.data._data)
            }
            else {
                setcompany("")
                setcompany({})
            }
        }).catch(() => {
            setcompany("")
            setcompany({})
        })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/category/view-website-categories`)
            .then((response) => {
                if (response.data.status == true) {
                    setcategories(response.data._data)
                }
                else {
                    setcategories([])
                }
            }).catch(() => {
                setcategories([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/sub-category/view-all-sub-categories`)
            .then((response) => {
                if (response.data.status == true) {
                    setsubcategory(response.data._data)
                }
                else {
                    setsubcategory([])
                }
            }).catch(() => {
                setsubcategory([])
            })
    }, [categories])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/sub-sub-category/view-website-sub-sub-category`)
            .then((response) => {

                if (response.data.status == true) {
                    setsubsubcategory(response.data._data)
                }
                else {
                    setsubsubcategory([])
                }
            }).catch(() => {
                setsubsubcategory([])
            })
    }, [])

    return (
        <>
            <div className="py-2 border-b border-gray-200 bg-white sm:mt-5 md:mt-0 ">
                <div className="sm:text-sm md:text-md px-2 text-gray-600 flex justify-between items-center max-w-[1320px] mx-auto w-full">
                    <>

                        <p className='md:block hidden'>Contact us 24/7 : {company?.mobile_number} / {company?.email}</p>


                    </>

                    <div className='flex gap-[2px] items-center '>
                        {
                            isregistereduser ?
                                <div className="relative group flex gap-[5px] items-center hover:text-[#c09578] transition-all duration-300 cursor-pointer">

                                    <p>My Account</p>
                                    <MdKeyboardArrowDown />

                                    <div className="absolute lg:right-0 left-0 top-[100%] z-50 p-5 w-[200px] border bg-white hidden group-hover:block">
                                        <Link href={'/my-dashboard'}>
                                            <p>My Account</p>
                                        </Link>
                                        <p className='cursor-pointer' onClick={Logout}>Logout</p>
                                    </div>
                                </div>
                                :
                                <Link href="/login-register" className='flex gap-[5px] items-center hover:text-[#c09578] transition-all duration-300'>
                                    <p>Login / Register</p>
                                    <IoIosArrowDown />
                                </Link>
                        }
                    </div>

                </div>
            </div>
            <>
                <div className="py-4 border-b border-gray-200 bg-white md:block hidden" >
                    <div className="max-w-[1320px] px-2 mx-auto flex justify-between items-center">
                        <Link href="/" className='font-bold text-gray-800'>
                            <img src={companylogo + company.company_logo} className='h-20' alt="" />
                        </Link>
                        <div className="flex gap-2 items-center justify-between text-black">
                            <>
                                <button type="button" className='flex md:hidden w-9 h-9 rounded-lg border border-gray-300 justify-center items-center relative group'>
                                    <BsSearch className=' text-lg ' onClick={() => setinputvisible(!inputvisible)} />
                                    <div className={`absolute top-full rounded-lg ps-1.5 border w-[250px] h-[30px] group-hover:block ${inputvisible ? "block" : "hidden"}`}>
                                        <input type="text" name="" id="" placeholder='Search Product...' className='w-full h-full focus:outline-0' />
                                    </div>
                                </button>

                                <div className="hidden md:flex items-center border border-gray-200 rounded-md w-[250px]">
                                    <input type="text" placeholder='Search product...' className='text-sm w-[95%] px-2 py-2.5 rounded-md focus:outline-0' />
                                    <button type="button" className='pe-2 text-center'>
                                        <BsSearch className=' text-md' />
                                    </button>
                                </div>
                            </>

                            <div className="text-black rounded-sm border border-gray-200  p-2 group hover:text-[#c09578] transition-all duration-300">

                                <Link href="/wishlist" className="">
                                    <FaHeart className='text-lg' />
                                </Link>
                            </div>
                            <div className="border border-gray-200 rounded-sm flex gap-[10px] items-center px-2 relative">
                                <Link href="/cart" className="text-black rounded-sm p-3 group hover:text-[#c09578] transition-all duration-300">
                                    <FaShoppingCart className='text-lg' />
                                </Link>

                                <div className="absolute top-[50%] left-[-8px] bg-[#c09578] w-[25px] h-[25px] flex justify-center items-center p-2 rounded-full translate-y-[-50%]">{mycartlength.length}</div>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="py-4 border-b border-gray-200 bg-white md:hidden block"  >
                    <div className="w-full mx-auto flex justify-between items-center">
                        <Link href="/" className='font-bold text-gray-800'>
                            <img src={companylogo + company.company_logo} className='h-20' alt="" />
                        </Link>
                        <div className="flex gap-2 items-center justify-between text-black">
                            <>
                                <button type="button" className='flex md:hidden w-9 h-9 rounded-lg border border-gray-300 justify-center items-center relative group'>
                                    <BsSearch className=' text-lg ' onClick={() => setinputvisible(!inputvisible)} />
                                    <div className={`absolute top-full rounded-lg ps-1.5 border w-[250px] h-[30px] group-hover:block ${inputvisible ? "block" : "hidden"}`}>
                                        <input type="text" name="" id="" placeholder='Search Product...' className='w-full h-full focus:outline-0' />
                                    </div>
                                </button>

                                <div className="hidden md:flex items-center border border-gray-200 rounded-md w-[250px]">
                                    <input type="text" placeholder='Search product...' className='text-sm w-[95%] px-2 py-2.5 rounded-md focus:outline-0' />
                                    <button type="button" className='pe-2 text-center'>
                                        <BsSearch className=' text-md' />
                                    </button>
                                </div>
                            </>
                            <div className="text-black rounded-sm border border-gray-200  p-2 group hover:text-[#c09578] transition-all duration-300">

                                <Link href="/wishlist" className="">
                                    <FaHeart className='text-lg' />
                                </Link>
                            </div>
                            <div className="border border-gray-200 rounded-sm flex gap-[10px] items-center px-2 relative">
                                <Link href="/cart" className="text-black rounded-sm p-3 group hover:text-[#c09578] transition-all duration-300">
                                    <FaShoppingCart className='text-lg' />
                                </Link>

                                <div className="absolute top-[50%] left-[-8px] bg-[#c09578] w-[25px] h-[25px] flex justify-center items-center p-2 rounded-full translate-y-[-50%]">{mycartlength.length}</div>
                            </div>

                        </div>
                        <div className="w-[30px] h-[30px] flex justify-center items-center" onClick={() => setcount(true)}>
                            <FaBarsStaggered className='text-black text-2xl' />
                        </div>
                    </div>
                </div>
            </>

            <>

                <div className="block md:hidden">
                    <div className={` ${count == true ? "fixed top-0 left-0 w-[70%] pt-[30px] bg-white h-[100%] border border-black z-99" : "hidden"} `}>
                        <RxCross1 className='text-black text-3xl absolute top-1.5 right-1.5' onClick={() => setcount(false)} />
                        <ul className='w-full relative grid grid-cols-1 p-5 gap-3 justify-center text-sm font-semibold text-gray-600'>
                            <li className='text-[#c09578] '><Link href="/">HOME</Link></li>
                            {
                                categories.length > 0 &&
                                categories.map((category) => {
                                    const matchedSubcategories = subcategory.filter(
                                        (sub) => sub.parent_category_id === category._id
                                    );
                                    return (
                                        <li key={category._id} className='flex flex-col gap-[3px] cursor-pointer'>
                                            <div className="flex items-center">
                                                <span className='py-2 w-full' onClick={() => setshow(category._id)}>{category.name}</span>
                                                {
                                                    show == category._id ? <IoIosArrowDown className='text-[18px]' /> : <IoIosArrowForward className='text-[18px]' />
                                                }
                                            </div>

                                            {
                                                matchedSubcategories.length > 0 &&
                                                <div className={` ${show == category._id ? "block" : "hidden"}`}>

                                                    <div className="flex flex-col gap-2 w-full">
                                                        {
                                                            matchedSubcategories.map((subcat) => {
                                                                const matchedSubSubCategories = subsubcategory.filter(
                                                                    (subsub) =>
                                                                        subsub?.parent_category_id?._id === category._id &&
                                                                        subsub?.sub_category_id?._id === subcat._id
                                                                );
                                                                return (
                                                                    <div key={subcat._id} className=''>
                                                                        <div className="flex items-center">
                                                                            <h1 className="font-extrabold w-full text-md" onClick={() => setshowsubsubcat(subcat._id)}>
                                                                                {subcat.name}
                                                                            </h1>
                                                                            {
                                                                                showsubsubcat == subcat._id ? <IoIosArrowDown className='text-[18px]' /> : <IoIosArrowForward className='text-[18px]' />
                                                                            }
                                                                        </div>

                                                                        {
                                                                            matchedSubSubCategories.length > 0 &&
                                                                            <ul className={` ${showsubsubcat == subcat._id ? "flex flex-col gap-1.5 overflow-scroll h-[150px] py-2" : "hidden"}`}>
                                                                                {
                                                                                    matchedSubSubCategories.map((subsubcat) => {
                                                                                        return (
                                                                                            <>
                                                                                                <Link href={`/categories/${subsubcat.slug}`}>
                                                                                                    <li key={subsubcat._id} className="hover:text-[#c09578] text-sm text-gray-600 transition-colors cursor-pointer">
                                                                                                        {subsubcat.name}
                                                                                                    </li>
                                                                                                </Link>

                                                                                            </>
                                                                                        )
                                                                                    })
                                                                                }

                                                                            </ul>
                                                                        }
                                                                    </div>
                                                                )
                                                            })
                                                        }
                                                    </div>

                                                </div>
                                            }
                                        </li>
                                    )
                                })
                            }

                            <li className='py-5'>
                                <div className="flex items-center ">
                                    <h2 className='py-2 w-full' onClick={() => setshowpages(0)}>Pages</h2>
                                    <IoIosArrowForward className='text-lg' />
                                </div>
                                <div className={`p-5 ${showpages == 0 ? "block" : "hidden"}`}>

                                    <ul className='flex flex-col gap-2'>
                                        {
                                            pages.length > 0 &&
                                            pages.map((pageitem) => {
                                                return (
                                                    <li key={pageitem.id} className='hover:text-[#c09578]'>
                                                        <Link href={pageitem.href}>{pageitem.item}</Link>
                                                    </li>
                                                )
                                            })
                                        }
                                    </ul>


                                </div>
                            </li>
                            <li className='py-5'><Link href="/contact-us">CONTACT US</Link></li>

                        </ul>
                    </div>
                </div>
                <div className="border-b border-gray-200 bg-white hidden md:block">
                    <ul className='max-w-[1320px] mx-auto relative text-center flex justify-center items-center lg:gap-[40px] sm:gap-[20px] text-sm font-semibold text-gray-600'>
                        <li className='text-[#c09578] py-5'><Link href="/">HOME</Link></li>
                        {categories.length > 0 &&
                            categories.map((category) => {
                                // Current category se match hone wale subcategories filter karein
                                const matchedSubcategories = subcategory.filter(
                                    (sub) => sub.parent_category_id === category._id
                                );
                                return (
                                    <li
                                        key={category._id}
                                        className="py-5 group flex gap-[5px] items-center justify-center relative cursor-pointer"
                                    >
                                        <span>{category.name}</span>
                                        <MdKeyboardArrowDown className="text-md" />

                                        {/* Submenu Dropdown Box */}
                                        {matchedSubcategories.length > 0 && (
                                            <div className="absolute border top-[100%] z-50 lg:w-[500px] sm:w-[300px] -left-10 bg-white shadow-lg hidden group-hover:block p-4">
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[1320px] mx-auto">
                                                    {matchedSubcategories.map((subItem) => {
                                                        // Current subcategory se match hone wale sub-subcategories filter karein
                                                        const matchedSubSubCategories = subsubcategory.filter(
                                                            (subsub) =>
                                                                subsub?.parent_category_id?._id === category._id &&
                                                                subsub?.sub_category_id?._id === subItem._id
                                                        );

                                                        return (
                                                            <div key={subItem._id} className="space-y-2">
                                                                {/* Subcategory Title */}
                                                                <h1 className="font-extrabold text-black text-md">
                                                                    {subItem.name}
                                                                </h1>

                                                                {/* Sub-subcategory List */}
                                                                {matchedSubSubCategories.length > 0 && (
                                                                    <ul className="flex flex-col gap-1">
                                                                        {matchedSubSubCategories.map((subSubItem) => (
                                                                            <Link href={`/categories/${subSubItem.slug}`}>
                                                                                <li
                                                                                    key={subSubItem._id}
                                                                                    className="hover:text-[#c09578] text-sm text-black transition-colors cursor-pointer"
                                                                                >
                                                                                    {subSubItem.name}
                                                                                </li>
                                                                            </Link>

                                                                        ))}
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        <li className='py-5 group relative'><Link href="#" className='flex gap-[5px]'>PAGES <MdKeyboardArrowDown className='text-lg' /></Link>
                            <div className="absolute top-[100%] z-50 p-5 w-[200px] left-0 border bg-white hidden group-hover:block">

                                <ul className='flex flex-col gap-2'>
                                    <li className='hover:text-[#c09578]'>
                                        <Link href={'/about-us'} >About Us</Link></li>
                                    <li className=' hover:text-[#c09578]'><Link href={'/cart'}>Cart</Link></li>
                                    <li className=' hover:text-[#c09578]'><Link href={'/checkout'}> Checkout</Link></li>
                                    <li className=' hover:text-[#c09578]'><Link href={'/frequently-question'}>Frequently Questions</Link></li>
                                </ul>


                            </div>
                        </li>
                        <li className='py-5'><Link href="/contact-us">CONTACT US</Link></li>
                    </ul>

                </div >
            </>

        </>
    )
}
