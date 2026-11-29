'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import OnlineStoreSection from '../OnlineStoreSection/OnlineStoreSection'

export default function SubSubCate() {

    let {subsubcateg}=useParams()
    
  return (
    <OnlineStoreSection subsubcateg={subsubcateg}/>
  )
}
