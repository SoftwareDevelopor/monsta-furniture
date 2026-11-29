'use client'
import axios from 'axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import '@/app/assets/css/style.css'
import { RxCross2 } from 'react-icons/rx'
import UpsellingProducts from '../UpsellingProducts.jsx/UpsellingProducts'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { addtocart } from '@/app/slice/CartSlice'
import { addtowishlist } from '@/app/slice/Wishlist'
export default function ProductDetailPage() {
    let { productID } = useParams()
    let dispatch = useDispatch()
    let cartitems = useSelector((store) => store.cart.cart)
    let wishlistitem = useSelector((store) => store.wishlist.wishlist)
    let [productdetail, setproductdetail] = useState({})
    let [productimage, setproductimage] = useState("")

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/view-product-details`, {
            slug: productID
        }).then((response) => {
            if (response.data.status == true) {
                setproductdetail(response.data._data)
                setproductimage(response.data.imagePath)
            }
            else {
                setproductdetail({})
            }
        }).catch(() => {
            setproductdetail()
        })
    }, [productID])

    let AddToCart = (imagepath, product) => {
        let { _id, name, image, sell_price,slug,estimate_delivery_days } = product
        let cartobj = {
            _id,
            name,
            image,
            slug,
            estimate_delivery_days,
            qty:null,
            imagepath,
            sell_price
        }
        dispatch(addtocart({ cart: cartobj }))
    }
    let AddToWishlist = (imagepath, product) => {
        let { _id, name, sell_price, image, stocks } = product
        let wishlistobj = {
            _id,
            name,
            sell_price,
            stocks,
            imagepath,
            image
        }
        dispatch(addtowishlist({ wishlist: wishlistobj }))
    }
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
                            <Link href="#" className="text-sm font-medium ms-2 text-[#c09578]">
                                {
                                    productdetail?.sub_sub_category_ids?.map(subsubcat => (subsubcat.name))
                                }
                            </Link>
                        </div>
                    </li>

                    <li>
                        <div className="flex items-center">
                            <svg className="rtl:rotate-180 w-3 h-3 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                            </svg>
                            <Link href="#" className="text-sm font-medium ms-2 text-[#c09578]">
                                {
                                    productdetail?.name
                                }
                            </Link>
                        </div>
                    </li>

                </ul>
            </nav>

            {
                productdetail ?
                    <>
                        <div className="max-w-[1320px] mx-auto w-full mt-5 p-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
                            <div className="flex items-center justify-center flex-col ">
                                <div className="relative">
                                    <img src={productimage + productdetail.image} alt={productdetail.image} title={productdetail.name} className='rounded-lg ' />
                                    <div className="absolute top-4 flex justify-end items-center right-4 w-full">
                                        {
                                            wishlistitem.find((v) => v._id == productdetail._id) ?
                                                <FaHeart className='text-red-500 text-lg' />
                                                :

                                                <FaRegHeart className='text-gray-400 text-2xl' />
                                        }
                                    </div>
                                </div>
                                <div className="grid grid-cols-4 items-center gap-2">
                                    {
                                        productdetail.images &&
                                        productdetail.images.map((image) => {
                                            return (
                                                <img src={productimage + image} alt={image} title={productdetail.name} className='w-full mt-3 rounded-lg' />
                                            )
                                        })
                                    }
                                </div>
                            </div>
                            <div className="flex flex-col gap-3">
                                <h1 className='lg:text-4xl text-lg font-bold playfair-display'>{productdetail.name}</h1>
                                <p className='font-light text-[#5a5a5a]'>{productdetail.short_description}</p>
                                <div className="flex flex-col mt-2 gap-2 lg:text-lg text-sm">
                                    <h2 className='text-gray-800'>Some Characteristics : </h2>
                                    <p>Product Code: {productdetail.product_code}</p>
                                    <p className='flex items-center gap-1'>Product Dimensions: {productdetail.product_length}L <RxCross2 /> {productdetail.product_width}W<RxCross2 /> {productdetail.product_height}H</p>
                                    <p>Estimate Delivery Days: {productdetail.estimate_delivery_days} Days</p>
                                    <p>Category: {productdetail?.parent_category_ids?.map(item => item.name)}</p>
                                    <p>Sub Category: {productdetail?.sub_category_ids?.map(item => item.name)}</p>
                                    <p>Sub Sub Category: {productdetail?.sub_sub_category_ids?.map(item => item.name)}</p>
                                    <p>Materials: {productdetail?.material_ids?.map(item => item.name)}</p>
                                    <p>Colors: {productdetail?.color_ids?.map(item => item.name)}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                    <h3 className='text-[#c09578] lg:text-xl text-lg font-bold'>Rs. {productdetail.sell_price}</h3>
                                    {
                                        cartitems.find((value) => value._id == productdetail._id) ?
                                            <button type="button" className='py-4 lg:text-lg text-md font-semibold text-white cursor-pointer hover:bg-red-500 lg:w-sm w-3xs bg-red-400 rounded-sm'>Delete Card Item</button>
                                            :
                                            <button onClick={() => AddToCart(productimage, productdetail)} type="button" className='py-4 lg:text-lg text-md font-semibold text-white cursor-pointer hover:bg-[#956d53] lg:w-sm w-3xs bg-[#c09578] rounded-sm'>Add to Card</button>
                                    }
                                </div>
                            </div>
                        </div>
                        <div className="max-w-[1320px] mx-auto w-full mt-[25px] p-3">
                            <p className='lg:text-xl text-md font-bold text-[#c09578] py-3 border-b border-b-gray-300'>Product Description: </p>
                            <p className='text-md text-[#5a5a5a] my-5'>{productdetail.long_description}</p>
                        </div>
                    </>
                    :
                    "No any product"
            }

            <UpsellingProducts />

        </>
    )
}
