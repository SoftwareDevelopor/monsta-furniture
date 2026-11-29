'use client'
import { addtocart, deleteCart } from '@/app/slice/CartSlice'
import { addtowishlist } from '@/app/slice/Wishlist'
import Link from 'next/link'
import React from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'

export default function BestSellingProducts({ bestsellingproducts, productimage }) {
    let dispatch = useDispatch()
    let cartitems = useSelector((store) => store.cart.cart)
    let wishlistitems = useSelector((store) => store.wishlist.wishlist)

    let addToCart = (imagepath, product) => {
        let { _id, image, name, sell_price,slug, estimate_delivery_days } = product
        let cartobj = {
            imagepath,
            _id,
            name,
            image,
            sell_price,
            slug,
            estimate_delivery_days,
            qty: null
        }
        dispatch(addtocart({ cart: cartobj }))
    }
    let addToWishlist = (imagepath, product) => {
        let { _id, image, name, sell_price, stocks } = product
        let wishlistcartobj = {
            imagepath,
            _id,
            image,
            name,
            sell_price,
            stocks
        }
        dispatch(addtowishlist({ wishlist: wishlistcartobj }))
    }
    return (
        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 items-center gap-3 '>

            {
                bestsellingproducts && bestsellingproducts.length > 0 &&
                bestsellingproducts.map((item) => {

                    return (
                        <div key={item._id} className="w-full bg-neutral-primary-soft rounded-sm shadow-md">
                            <Link href={`/product-details/${item.slug}`}>
                                <img className="rounded-base w-full  " src={productimage + item.image} alt="product image" />
                            </Link>
                            <div className='p-2 flex flex-col gap-3 items-center'>
                                <h2 className='text-gray-500'>{item?.sub_sub_category_ids?.map(subsubitem => subsubitem.name)}</h2>
                                <Link href={`/product-details/${item.slug}`}>
                                    <h5 className="text-lg text-heading font-bold tracking-tight">{item?.name}</h5>
                                </Link>
                                <div className="w-[90%] m-1.5 border h-0.5 border-gray-200"></div>
                                <div className="flex items-center gap-5 mt-2">
                                    <span className="text-lg text-heading line-through font-semibold">Rs. {item.actual_price}</span>
                                    <span className="text-xl text-[#ca9578] font-bold text-heading">Rs. {item.sell_price}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="lg:w-[40px] lg:h-[40px] w-[25px] h-[25px] flex justify-center items-center rounded-sm">
                                        {
                                            wishlistitems.find((v) => v._id == item._id) ?
                                                <FaHeart className='text-red-500 text-2xl' />
                                            :
                                            <FaRegHeart onClick={() => addToWishlist(productimage, item)} className='text-black text-2xl' />
                                        }

                                    </div>
                                    {
                                        cartitems.find((cartitem) => cartitem._id == item._id) ?
                                            <button type="button" onClick={() => dispatch(deleteCart({ _id: item._id }))} className='bg-red-600 lg:text-xl text-sm px-4 py-2 rounded-sm text-white'>Delete Cart Item</button>
                                            :
                                            <button onClick={() => addToCart(productimage, item)} type="button" className='bg-gray-400 lg:text-xl text-sm px-4 py-2 rounded-sm'>Add To Cart</button>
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
