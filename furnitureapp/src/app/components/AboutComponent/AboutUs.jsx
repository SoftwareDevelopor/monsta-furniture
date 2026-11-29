'use client'
import React, { useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import axios from 'axios';

export default function AboutUs() {
    var settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        slidesPerRow: 1,
    };
    let [testimonial, settestimonial] = useState([])
    let [productimage, setproductimage] = useState("")
    useEffect(() => {
        axios.post(`${process.env.base_url}api/website/testimonial/view-testimonial`)
            .then((response) => {
                if (response.data.status == true) {
                    settestimonial(response.data._data)
                    setproductimage(response.data.imagePath)
                }
                else {
                    settestimonial([])
                }
            }).catch(() => {
                settestimonial([])
            })
    }, [])
    return (
        <>
            <section className='py-6 text-black lg:px-9 p-3'>
                <h1 className='text-center font-bold text-2xl'>What Our Customers Say</h1>
                <Slider {...settings}>
                    {
                        testimonial.length > 0 ?
                            testimonial.map((item) => {
                                return (
                                    <div>
                                        <div className="flex flex-col items-center text-center my-8 justify-center gap-3">
                                            <p>{item.description}</p>
                                            <figure>
                                                <img src={productimage + item.image} alt="" />
                                            </figure>
                                            <figcaption>
                                                {item.name}
                                            </figcaption>
                                            <h6>{item.designation}</h6>
                                        </div>
                                    </div>
                                )
                            })
                            :
                            ""
                    }

                </Slider>
            </section>

        </>
    )
}
