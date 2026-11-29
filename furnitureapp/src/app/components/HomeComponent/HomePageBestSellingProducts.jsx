'use client'
import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import Slider from 'react-slick'
import '@/app/assets/css/style.css'
import { useDispatch, useSelector } from 'react-redux'
import { addtocart, deleteCart } from '@/app/slice/CartSlice'
import { addtowishlist } from '@/app/slice/Wishlist'

export default function HomePageBestSellingProducts() {
    let dispatch = useDispatch()
    let cartitems = useSelector((store) => store.cart.cart)
    let wishlistcartitems = useSelector((store) => store.wishlist.wishlist)
    let [bestsellingproducts, setbestsellingproducts] = useState([])
    let [productimage, setproductimage] = useState("")

    var settings = {
        dots: false,
        // Dynamic infinite: agar items 4 ya usse kam hain toh infinite false rahega, warna true
        infinite: bestsellingproducts?.length > 4,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 2000,
        slidesToShow: 4,
        slidesToScroll: 1,
        // Yeh ensure karega ki agar items total count se kam hain toh extra blank space ya clone na bane
        swipeToSlide: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    arrows: true,
                    infinite: bestsellingproducts?.length > 4,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: bestsellingproducts?.length > 2,
                }
            },
            {
                breakpoint: 800,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: bestsellingproducts?.length > 2,
                }
            },
            {
                breakpoint: 820,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: bestsellingproducts?.length > 2,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: bestsellingproducts?.length > 2,
                }
            },
            {
                breakpoint: 650,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: bestsellingproducts?.length > 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: bestsellingproducts?.length > 1,
                }
            }
        ]
    };

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/best-selling-products`)
            .then((response) => {
                if (response.data.status == true) {
                    setbestsellingproducts(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    setbestsellingproducts([])
                }
            }).catch(() => {
                setbestsellingproducts([])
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
    let AddToWishlist=(imagepath,product)=>{
        let {_id,name,image,sell_price,stocks}=product
        let wishlistcartobj={
            _id,
            imagepath,
            image,
            name,
            sell_price,
            stocks
        }
        dispatch(addtowishlist({wishlist:wishlistcartobj}))
    }
    
    return (


        <div className="slider-container overflow-hidden my-5 max-w-[1320px] mx-auto p-3 text-black bestsell">
            <h1 className='lg:text-3xl text-md font-extralight mb-5'>Best Selling Products</h1>
            <Slider key={bestsellingproducts.length} {...settings}>

                {
                    bestsellingproducts && bestsellingproducts.length > 0 &&
                    bestsellingproducts.map((items) => {

                        return (

                            <div key={items._id} className="w-full bg-neutral-primary-soft rounded-sm shadow-md my-1.5 lg:my-0">
                                <Link href={`/product-details/${items.slug}`}>
                                    <img className="rounded-base w-full" src={productimage + items.image} alt="product image" />
                                </Link>
                                <div className='p-2 mt-2 flex flex-col gap-3 items-center'>
                                    <h2 className='text-gray-500 lg:text-lg text-xs'>{items?.sub_sub_category_ids.map(i => i.name)}</h2>
                                    <Link href={`/product-details/${items.slug}`}>
                                        <h5 className="lg:text-[16px] text-xs text-heading font-bold tracking-tight">{items?.name}</h5>
                                    </Link>
                                    <div className="w-[90%] border h-0.5 border-gray-200"></div>
                                    <div className="flex items-center justify-between ">
                                        <span className="lg:text-lg text-sm text-heading line-through font-semibold">Rs. {items.actual_price}</span>
                                        <span className="lg:text-xl text-sm text-[#ca9578] font-bold text-heading">Rs. {items.sell_price}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="lg:w-[30px] w-[25px] lg:h-[30px] h-[25px] flex justify-center items-center rounded-sm">
                                            {
                                                wishlistcartitems.find((v)=>v._id==items._id) ?
                                                <FaHeart className='text-red-500 text-lg'/>
                                                :
                                                <FaRegHeart onClick={() => AddToWishlist(productimage, items)} className='lg:text-xl text-sm' />
                                            }
                                        </div>
                                        {
                                            cartitems.find((cartitem) => cartitem._id == items._id) ?
                                                <button type="button" onClick={() => dispatch(deleteCart({ _id: items._id }))} className='bg-red-600 lg:text-xl text-sm px-4 py-2 rounded-sm text-white'>Delete Cart Item</button>
                                                :
                                                <button onClick={() => addToCart(productimage, items)} type="button" className='bg-gray-400 lg:text-xl text-sm px-4 py-2 rounded-sm'>Add To Cart</button>
                                        }
                                    </div>
                                </div>
                            </div>

                        )
                    })
                }



            </Slider>
        </div>
    )
}
