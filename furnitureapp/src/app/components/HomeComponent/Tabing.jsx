'use client'
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import '@/app/assets/css/style.css'
import { useDispatch, useSelector } from 'react-redux'
import { addtocart, deleteCart } from '@/app/slice/CartSlice'
import { addtowishlist } from '@/app/slice/Wishlist'

export default function Tabing() {
    let dispatch = useDispatch()
    let cartitems = useSelector((store) => store.cart.cart)
    let wishlistcartitems = useSelector((store) => store.wishlist.wishlist)
    let [featured, setfeatured] = useState([])
    let [newarrival, setnewarrival] = useState([])
    let [onsale, setonsale] = useState([])
    let [changeContent, setChangeContent] = useState(1)
    let [productimage, setproductimage] = useState("")
    let content = null

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/featured-products`)
            .then((response) => {
                if (response.data.status == true) {
                    setfeatured(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    setfeatured([])
                }
            }).catch(() => {
                setfeatured([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/new-arrival-products`)
            .then((response) => {
                if (response.data.status == true) {
                    setnewarrival(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    setnewarrival([])
                }
            }).catch(() => {
                setnewarrival([])
            })
    }, [])

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/onsale-products`)
            .then((response) => {
                if (response.data.status == true) {
                    setonsale(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    setonsale([])
                }
            }).catch(() => {
                setonsale([])
            })
    }, [])

    let addToCart = (imagepath, product) => {
        let { _id, image, name, sell_price,slug,estimate_delivery_days } = product
        let cartobj = {
            imagepath,
            _id,
            slug,
            estimate_delivery_days,
            name,
            image,
            sell_price,
            qty: null
        }
        dispatch(addtocart({ cart: cartobj }))
    }

    let AddToWishlist = (imagepath, product) => {
        let { _id, name, image, sell_price, stocks } = product
        let wishlistcartobj = {
            _id,
            name,
            imagepath,
            image,
            sell_price,
            stocks
        }
        dispatch(addtowishlist({ wishlist: wishlistcartobj }))
    }

    if (changeContent == 1) {
        content = (
            <div className="max-w-[1320px] mx-auto grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 items-center justify-between gap-4 p-5" id="profile" role="tabpanel" aria-labelledby="profile-tab">

                {
                    featured.map((items, index) => {
                        return (
                            <div key={index} className="w-full text-center max-w-sm bg-white rounded-lg shadow-md text-black">
                                <Link href="#">
                                    <img className="rounded-t-lg" src={productimage + items.image} alt="product image" />
                                </Link>
                                <div className="py-3 flex flex-col items-center gap-4">
                                    <h5 className="lg:text-lg text-md font-semibold text-gray-900">{items?.sub_sub_category_ids.map((i) => i.name)}</h5>
                                    <p className='text-center lg:text-xl text-lg font-bold text-gray-800 hover:text-[#c09578] playfair-display'>{items.name}</p>
                                    <span className="text-md font-bold text-gray-900">Rs. {items.sell_price}</span>

                                    <div className="flex items-center justify-between gap-4">
                                        <span className='w-[40px] h-[40px] rounded-lg text-black flex items-center justify-center'>
                                            {
                                                wishlistcartitems.find((v) => v._id == items._id) ?
                                                    <FaHeart className='text-red-500 text-lg' />
                                                    :
                                                    <FaRegHeart className='text-lg' onClick={() => AddToWishlist(productimage, items)} />
                                            }
                                        </span>
                                        {
                                            cartitems.find((cartitem) => cartitem._id == items._id) ?
                                                <button type='button' onClick={() => dispatch(deleteCart({ _id: items._id }))} className="bg-red-600 text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center">Delete Cart Item</button>
                                                :

                                                <button type='button' onClick={() => addToCart(productimage, items)} className="bg-gray-400 text-black font-medium rounded-lg text-sm px-5 py-2.5 text-center">Add to cart</button>
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }


            </div>
        )
    }
    else if (changeContent == 2) {
        content = (
            <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 items-center justify-between gap-4 max-w-[1320px] mx-auto p-5" id="profile" role="tabpanel" aria-labelledby="profile-tab">

                {
                    newarrival.map((items, index) => {
                        return (

                            <div key={index} className="w-full text-center max-w-sm bg-white rounded-lg shadow-md text-black">
                                <Link href="#">
                                    <img className="rounded-t-lg" src={productimage + items.image} alt="product image" />
                                </Link>
                                <div className="py-3 flex flex-col items-center gap-4">
                                    <h5 className="lg:text-lg text-md font-semibold text-gray-900">{items?.sub_sub_category_ids.map((i) => i.name)}</h5>
                                    <p className='text-center lg:text-xl text-lg font-bold text-gray-800 hover:text-[#c09578] playfair-display'>{items.name}</p>
                                    <span className="text-md font-bold text-gray-900">Rs. {items.sell_price}</span>

                                    <div className="flex items-center justify-between gap-4">
                                        <span className='w-[40px] h-[40px] rounded-lg text-black flex items-center justify-center'>
                                            {
                                                wishlistcartitems.find((v) => v._id == items._id) ?
                                                    <FaHeart className='text-red-500 text-lg' />
                                                    :
                                                    <FaRegHeart onClick={()=>AddToWishlist(productimage,items)} className='text-lg' />
                                            }
                                        </span>
                                        {
                                            cartitems.find((cartitem) => cartitem._id == items._id) ?
                                                <button type='button' onClick={() => dispatch(deleteCart({ _id: items._id }))} className="bg-red-600 text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center">Delete Cart Item</button>
                                                :

                                                <button type='button' onClick={() => addToCart(productimage, items)} className="bg-gray-400 text-black font-medium rounded-lg text-sm px-5 py-2.5 text-center">Add to cart</button>
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }

            </div>
        )
    }

    else if (changeContent == 3) {
        content = (
            <div className="p-5 max-w-[1320px] mx-auto grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 items-center justify-between gap-4" id="profile" role="tabpanel" aria-labelledby="profile-tab">

                {
                    onsale.map((items, index) => {
                        return (


                            <div key={index} className="w-full text-center max-w-sm bg-white rounded-lg shadow-md text-black">
                                <Link href="#">
                                    <img className="rounded-t-lg" src={productimage + items.image} alt="product image" />
                                </Link>
                                <div className="py-3 flex flex-col items-center gap-4">
                                    <h5 className="lg:text-lg text-md font-semibold text-gray-900">{items?.sub_sub_category_ids.map((i) => i.name)}</h5>
                                    <p className='text-center lg:text-xl text-lg font-bold text-gray-800 hover:text-[#c09578] playfair-display'>{items?.name}</p>
                                    <span className="text-md font-bold text-gray-900">Rs. {items.sell_price}</span>

                                    <div className="flex items-center justify-between gap-4">
                                        <span className='lg:w-[40px] w-[25px] h-[25px] lg:h-[40px] rounded-lg text-black flex items-center justify-center'>
                                            {
                                                wishlistcartitems.find((v) => v._id == items._id) ?
                                                    <FaHeart className='text-red-500 text-lg' />
                                                    :
                                                    <FaRegHeart onClick={()=>AddToWishlist(productimage,items)} className='text-lg' />
                                            }

                                        </span>
                                        {
                                            cartitems.find((cartitem) => cartitem._id == items._id) ?
                                                <button type='button' onClick={() => dispatch(deleteCart({ _id: items._id }))} className="bg-red-600 text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center">Delete Cart Item</button>
                                                :

                                                <button type='button' onClick={() => addToCart(productimage, items)} className="bg-gray-400 text-black font-medium rounded-lg text-sm px-5 py-2.5 text-center">Add to cart</button>
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }


            </div>
        )
    }

    return (
        <>


            <div className="py-6 border-b text-gray-500 dark:border-gray-700 " >
                <ul className="flex flex-wrap items-center justify-center text-sm font-medium text-center " id="default-tab" data-tabs-toggle="#default-tab-content" role="tablist">
                    <li className="" onClick={() => setChangeContent(1)} role="presentation">
                        <button className="inline-block px-7 py-4 border text-xl font-extrabold group hover:border-[#c09578] hover:text-[#c09578]" id="profile-tab" data-tabs-target="#profile" type="button" role="tab" aria-controls="profile" >Featured</button>
                    </li>
                    <li className="" onClick={() => setChangeContent(2)} role="presentation">
                        <button className="inline-block px-7 py-4 border group hover:border-[#c09578] hover:text-[#c09578] text-xl font-extrabold" id="dashboard-tab" data-tabs-target="#dashboard" type="button" role="tab" aria-controls="dashboard" >New Arrivals</button>
                    </li>
                    <li className="" onClick={() => setChangeContent(3)} role="presentation">
                        <button className="inline-block px-7 py-4 border text-xl font-extrabold group hover:border-[#c09578] hover:text-[#c09578]" id="settings-tab" data-tabs-target="#settings" type="button" role="tab" aria-controls="settings" >Onsale</button>
                    </li>

                </ul>
            </div>
            <div id="default-tab-content">

                {content}
            </div>

        </>
    )
}
