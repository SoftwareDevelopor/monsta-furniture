"use client"
import React, { useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import axios from 'axios';
import Link from 'next/link';


export default function Banner() {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        slidesPerRow: 1,
        autoplay: true,
        autoplaySpeed: 3000,
    };

    let [sliders, setsliders] = useState([])
    let [imagepath, setimagepath] = useState("")

    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/slider/view`)
            .then((response) => {
                if (response.data.status) {
                    setimagepath(response.data.imagepath)
                    setsliders(response.data._data)
                }
                else {
                    setsliders([])
                    setimagepath("")
                }
            }).catch(() => {
                setsliders([])
                setimagepath("")
            })
    }, [])

    return (
        <>
            <div className="overflow-hidden ">
                <Slider {...settings}>
                    {
                        sliders.length > 1 ?
                            sliders.map((items, id) => {
                                return (

                                    <div key={id}>
                                        <img src={imagepath + items?.image} alt={items?.title} title={items.title} className='w-full lg:h-[550px] md:h-[500px] sm:h-[400px]' />
                                    </div>
                                )
                            })

                            :
                            <></>
                    }
                </Slider>
            </div>
            <div className='w-full border-t bg-white  px-3 py-5'>
                <div className='max-w-[900px] mx-auto grid grid-cols-1 gap-5 mt-3 md:grid-cols-2 items-center justify-between'>
                    <Link href={'/top-rated'}>
                        <figure className='relative group overflow-hidden'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/124ad5ba-005d-4b47-a707-a9a87033833a-1670180400.webp" alt="" className='w-full h-full group-hover:scale-110 duration-300' />
                            <div className="absolute left-10 top-10">
                                <p>Top Rated Products</p>
                                <p className='font-extrabold text-2xl'>Furnitures Collection</p>
                            </div>
                        </figure>
                    </Link>
                    <Link href={'/best-selling'}>
                        <figure className='relative group overflow-hidden'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0d588bec-d9a0-4645-8e7a-b49ef67b34be-1670180400.webp" alt="" className='w-full h-full group-hover:scale-110 duration-300' />
                            <div className="absolute left-8 top-10">
                                <p>Best Selling Products</p>
                                <p className='font-extrabold text-2xl'>Furnitures Collection</p>
                            </div>
                        </figure>
                    </Link>
                </div>
            </div>
        </>
    )
}
