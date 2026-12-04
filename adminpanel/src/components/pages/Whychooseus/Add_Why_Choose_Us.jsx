import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

export default function Why_Choose_Us() {

  let {id}=useParams()

  let route=useNavigate()

  let [whychooseusdetail,setwhychooseusdetail]=useState("")

  var apiurl
  if(id){
    apiurl=`${import.meta.env.VITE_API_BASE_URL}api/admin/why-choose-us/update/${id}`
  }
  else{
    apiurl=`${import.meta.env.VITE_API_BASE_URL}api/admin/why-choose-us/create`
  }
  let handleWhyChooseUsSubmit = (e) => {
    e.preventDefault()
    axios.post(apiurl, e.target)
      .then((response) => {
        if(response.data.status==true){
          toast.success(response.data.msg)
          e.target.reset()
          route('/why-choose-us/view')
        }
        else{
          toast.warning(response.data.msg)
        }
      }).catch(() => {
        toast.error("Something went wrong...!")
      })
  }

  useEffect(()=>{
    axios.post(`${import.meta.env.VITE_API_BASE_URL}api/admin/why-choose-us/details`,{
      id
    }).then((response)=>{
      if(response.data.status==true){
        setwhychooseusdetail(response.data._data)
        toast.success(response.data.msg)
      }
      else{
        toast.info(response.data.msg)
        setwhychooseusdetail("")
      }
    }).catch(()=>{
      toast.error("Something went wrong...!")
    })
  },[id])

  return (
    <div>

      <h3 className='text-lg border-b border-gray-400 py-3 mb-3'>Home/
        <Link to="/why-choose-us/add" className='text-blue-500 hover:text-blue-700'>Why Choose Us</Link>
        <span>{id ? "/Update" : "/Add"}</span>
      </h3>

      <div className='mx-9 border border-black rounded-lg my-9'>
        <div className='bg-gray-200 rounded-lg py-4 px-4'>
          <h2 className='text-3xl font-semibold'>{id ? "Update" : "Add"} Why Choose Us
          </h2>
        </div>
        <form className="grid grid-cols-[40%_auto] p-3 gap-3" onSubmit={handleWhyChooseUsSubmit}>
          
          <div className="">
            <div className="">
              <label htmlFor="title">Title</label>
              <input type="text" name="title" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3' id="" placeholder='Title' defaultValue={whychooseusdetail?.title} />
            </div>
            <div className="">
              <label htmlFor="Order">Order</label>
              <input type="number" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-4 my-3' name="order" id="" placeholder='Order' defaultValue={whychooseusdetail?.order} />
            </div>
            <div className="">
              <label htmlFor="Description">Description</label>
              <textarea type="text" className='w-full p-2 resize-none text-gray-400 shadow-sm rounded-lg border my-3' name="description" id="" placeholder='Long Description..' defaultValue={whychooseusdetail?.description} rows={11}/>
            </div>
          </div>

          <button type="submit" className='py-3 text-center text-lg font-semibold bg-purple-600 rounded-md'>{id ? "Update" : "Add"} Why Choose Us</button>
        </form>
      </div>
    </div>
  )
}


