'use client'
import { deleteWisthlist } from '@/app/slice/Wishlist';
import Link from 'next/link';
import React from 'react'
import { RiDeleteBin6Fill } from 'react-icons/ri';
import { useDispatch, useSelector } from 'react-redux'

export default function WishlistComponent() {

    let wishlistitems = useSelector((store) => store.wishlist.wishlist)
    let dispatch=useDispatch()

    return (
        <div className="w-full py-8 bg-white">
            <div className="max-w-[1320px] mx-auto px-4">
                <h1 className="text-3xl font-semibold text-center text-black">
                    Wishlist Cart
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
                                <Link
                                    href="#"
                                    className="text-sm font-medium ms-2 text-[#c09578]"
                                >
                                    WishList Cart
                                </Link>
                            </div>
                        </li>
                    </ol>
                </nav>

                {wishlistitems.length == 0 ? (
                    <div className="text-center py-12">
                        <h2 className="text-2xl font-semibold text-gray-600 mb-4">Your wishlist cart is empty</h2>
                        <p className="text-gray-500 mb-6">Looks like you haven't added any items to your wishlist cart yet.</p>
                        <Link
                            href="/online-store"
                            className="inline-block bg-[#c09578] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#a37e62] transition duration-300"
                        >
                            Add to Wishlist Items
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-8 mt-8">
                        <div className="lg:col-span-2">
                            <table className="w-full text-sm text-center rtl:text-right border text-black">
                                <thead className="text-xs uppercase bg-gray-300 ">
                                    <tr>
                                        <th scope="col" className=" border lg:p-4 p-2 text-center">
                                            Delete
                                        </th>
                                        <th scope="col" className=" border lg:p-4 p-2 text-center">
                                            Image
                                        </th>
                                        <th scope="col" className=" border lg:p-4 p-2 text-center">
                                            Product
                                        </th>
                                        <th scope="col" className=" border lg:p-4 p-2 text-center">
                                            Price
                                        </th>
                                        <th scope="col" className=" border lg:p-4 p-2 text-center">
                                            Stocks
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {wishlistitems.map((items) => {
                                        console.log(items)
                                        return (
                                            <tr key={items._id} className="bg-white text-center border">
                                                <td
                                                    scope="col"
                                                    className=" flex items-center justify-center" 
                                                >
                                                    <RiDeleteBin6Fill onClick={()=>dispatch(deleteWisthlist({_id:items._id}))} className="text-red-500 text-2xl cursor-pointer"  />
                                                </td>
                                                <td scope="col" className="border p-2 text-center">
                                                    <img
                                                        src={items.image}
                                                        alt={items.name} title={items.name}
                                                        className="max-w-[110px] mx-auto"
                                                    />
                                                </td>
                                                <td scope="col" className="border-e p-2 text-center">
                                                    {items.name}
                                                </td>
                                                <td scope="col" className="border-e p-2 text-center">
                                                    Rs. {items.sell_price}
                                                </td>
                                                <td scope="col" className="p-4.5 border-e flex items-center gap-4 justify-center">
                                                    {items.stocks < 3 ? "Out of Stocks" : items.stocks}
                                                </td>
                                            </tr>
                                );
                                    })}
                            </tbody>
                        </table>
                    </div>
                    </div>
                )}
        </div>
        </div >
    )
}
