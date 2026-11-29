'use client'
import React, { useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import { FaHeart } from 'react-icons/fa6';
import Link from 'next/link';
import axios from 'axios';
import { FaRegHeart } from 'react-icons/fa';
import '@/app/assets/css/style.css'
import { useDispatch, useSelector } from 'react-redux';
import { addtocart, deleteCart } from '@/app/slice/CartSlice';
import { addtowishlist } from '@/app/slice/Wishlist';

export default function UpsellingProducts() {
    let [upsellproducts, setupsellproducts] = useState([])
    let [productimage, setproductimage] = useState("")
    let dispatch = useDispatch()
    let cartitems = useSelector((store) => store.cart.cart)
    let wishlistcartitems=useSelector((store)=>store.wishlist.wishlist)

    //Yeh issue React-Slick (ya general slick slider) mein tab aata hai jab uski configuration mein slidesToShow ya slidesToScroll ki value total items se zyada hoti hai, ya phir slider ki infinite loop / cloning logic ki wajah se items repeat hone lagte hain.
    // Is problem ko fix karne ke liye yeh steps follow karein:
    // 1. infinite: false set karein (Agar loop nahi chahiye)
    // Agar aapko items ko repeat nahi karna hai aur exactly 10 items par hi slider ko rok dena hai, toh settings mein infinite: false kar dein:
    // const settings = {
    //   dots: true,
    //   infinite: false, // Items repeat nahi honge
    //   speed: 500,
    //   slidesToShow: 4,  // Aap apne hisaab se adjust kar sakte hain
    //   slidesToScroll: 1
    // };
    // 2. Dynamic infinite check lagayein (Best Practice)
    // Agar aap chahte hain ki agar items kam hain (jaise 10 ya usse kam) toh slider infinite loop na chale, aur agar items zyada hain toh chal sake, toh aap total items ki length check karke dynamic configuration de sakte hain:
    // const products = [...]; // Aapke 10 items ka array
    // const settings = {
    //   dots: true,
    //   infinite: products.length > 4, // Agar items slidesToShow (jaise 4) se zyada hain tabhi infinite chale
    //   speed: 500,
    //   slidesToShow: 4,
    //   slidesToScroll: 1,
    // };
    // 3. Responsive Settings Check Karein
    // Kabhi-kabhi hum responsive breakpoints set karte hain jahan slidesToShow ki value badhi hoti hai, uski wajah se bhi clones zyada create ho jate hain. Ensure karein ki responsive settings mein bhi values theek hon:
    // const settings = {
    //   dots: true,
    //   infinite: false,
    //   speed: 500,
    //   slidesToShow: 4,
    //   slidesToScroll: 1,
    //   responsive: [
    //     {
    //       breakpoint: 1024,
    //       settings: {
    //         slidesToShow: 3,
    //         infinite: products.length > 3,
    //       }
    //     },
    //     {
    //       breakpoint: 600,
    //       settings: {
    //         slidesToShow: 2,
    //         infinite: products.length > 2,
    //       }
    //     }
    //   ]
    // };
    // Aapka current settings object kaisa hai? Agar upar wale solutions se baat na bane, toh apna code snippet share karein, hum isko turant theek kar lenge!

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/products/upselling-products`)
            .then((response) => {
                if (response.data.status == true) {
                    setupsellproducts(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    setupsellproducts([])
                }
            }).catch(() => {
                setupsellproducts([])
            })
    }, [])

    var settings = {
        arrows: true,
        dots: false,
        // Dynamic infinite: agar items 4 ya usse kam hain toh infinite false rahega, warna true
        infinite: upsellproducts?.length > 4,
        speed: 200,
        slidesToShow: 4,
        slidesToScroll: 1,

        autoplay: true,
        autoplaySpeed: 3000,
        // Yeh ensure karega ki agar items total count se kam hain toh extra blank space ya clone na bane
        swipeToSlide: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    infinite: upsellproducts?.length > 4,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: upsellproducts?.length > 2,
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: upsellproducts?.length > 1,
                }
            }
        ]
    };

    let addToCart = (imagepath, product) => {
        let { _id, image, name, sell_price,slug,estimate_delivery_days } = product
        let cartobj = {
            imagepath,
            slug,
            estimate_delivery_days,
            _id,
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
            name,
            imagepath,
            image,
            sell_price,
            stocks
        }
        dispatch(addtowishlist({wishlist:wishlistcartobj}))
    }

    return (
        <div className="slider-container overflow-hidden my-5 max-w-[1320px] mx-auto p-3 text-black upsell">
            <h1 className='lg:text-3xl text-md font-extralight mb-5'>Up Selling Products</h1>
            <Slider key={upsellproducts.length} {...settings}>
                {
                    upsellproducts && upsellproducts.length > 0 &&
                    upsellproducts.map((items) => {
                        return (
                            <div key={items._id} className="w-full bg-neutral-primary-soft rounded-sm shadow-md">
                                <Link href={`/product-details/${items.slug}`}>
                                    <img className="rounded-base w-full" src={productimage + items.image} alt="product image" />
                                </Link>
                                <div className='p-2 mt-3 flex flex-col gap-3 items-center'>
                                    <h2 className='text-gray-500'>{items.sub_sub_category_ids?.map(i=>i.name)}</h2>
                                    <Link href={`/product-details/${items.slug}`}>
                                        <h5 className="lg:text-lg text-sm text-heading font-bold tracking-tight">{items?.name}</h5>
                                    </Link>
                                    <div className="w-[90%] m-1.5 border h-0.5 border-gray-200"></div>
                                    <div className="flex items-center gap-5 mt-2">
                                        <span className="lg:text-lg text-sm text-heading line-through font-semibold">Rs. {items.actual_price}</span>
                                        <span className="lg:text-xl text-sm text-[#ca9578] font-bold text-heading">Rs. {items.sell_price}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="lg:w-[40px] lg:h-[40px] w-[25px] h-[25px] flex justify-center items-center rounded-sm">
                                            {
                                                wishlistcartitems.find((v)=>v._id==items._id) ?
                                                <FaHeart className='text-red-500 text-lg'/>
                                                :
                                                <FaRegHeart onClick={()=>AddToWishlist(productimage,items)} className='text-lg text-black'/>
                                            }
                                        </div>
                                        {
                                            cartitems.find((cartitem) => cartitem._id == items._id) ?
                                                <button type="button" onClick={()=>dispatch(deleteCart({_id:items._id}))} className='bg-red-600 lg:text-xl text-sm px-4 py-2 rounded-sm text-white'>Delete Cart Item</button>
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
