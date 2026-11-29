import Link from 'next/link'
import React from 'react'

export default function notfound() {
  return (
    <>
    <div className='flex flex-col items-center justify-center h-screen'>
        <h1 className='text-4xl font-bold'>404</h1>
        <p className='text-2xl'>Page Not Found</p>
        <Link href='/' className='text-blue-500'>Go to Home</Link>
    </div>
    
    
    </>
  )
}
