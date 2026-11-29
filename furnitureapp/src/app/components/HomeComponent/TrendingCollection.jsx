'use client'

import React from 'react'
import backgroundImage from '@/app/assets/images/Desktop-Floor-Pictures-620x388.jpg';
import { useRouter } from 'next/navigation';

export default function TrendingCollection() {
    let route = useRouter()
    return (
        <>
            <section className="py-[110px] px-5 text-gray-900" style={{ backgroundImage: `url(${backgroundImage.src})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover' }}>
                <div className="max-w-[1320px] mx-auto grid grid-cols-1 gap-5 ">
                    <div className="">
                        <h1 className='text-4xl font-bold'>New Trending Collection</h1>
                        <p>We Believe That Good Thing Is Always In Season</p>
                    </div>
                    <div>
                        <button onClick={() => route.push('/online-store')} type="button" className='border border-[#c09578] text-[#c09578] group hover:bg-[#c09578] hover:text-white px-7 py-4'>SHOPPING NOW</button>
                    </div>

                </div>
            </section>
        </>

    )
}
