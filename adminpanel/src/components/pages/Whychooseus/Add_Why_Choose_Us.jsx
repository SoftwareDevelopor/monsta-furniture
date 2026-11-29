import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

export default function Why_Choose_Us() {

  let {id}=useParams()

  let route=useNavigate()
  
  let [image, setimage] = useState("")

  let [Image,setImage]=useState("")

  let [whychooseusdetail,setwhychooseusdetail]=useState("")

  let handleimage = (e) => {
    setimage(URL.createObjectURL(e.target.files[0]))
  }

  var apiurl
  if(id){
    apiurl=`https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/why-choose-us/update/${id}`
  }
  else{
    apiurl="https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/why-choose-us/create"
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
    axios.post("https://mongooseapi-gg8sdklf4-softwaredevelopors-projects.vercel.app/api/admin/why-choose-us/details",{
      id
    }).then((response)=>{
      if(response.data.status==true){
        setwhychooseusdetail(response.data._data)
        toast.success(response.data.msg)
        setImage(response.data.imagepath + response.data._data.image)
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
            <label htmlFor="Color">Choose Image</label>
            <div  class="mt-2 flex justify-center rounded-lg border border-gray-400 border-dashed px-6 py-10">
              <div class="text-center" >
                <svg viewBox="0 0 24 24" fill="currentColor" data-slot="icon" aria-hidden="true" class="mx-auto size-12 text-gray-600">
                  <path d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z" clip-rule="evenodd" fill-rule="evenodd" />
                </svg>
                <div class="mt-4 flex text-sm/6 text-gray-400" >
                  <label for="file-upload" class="relative cursor-pointer rounded-md bg-transparent font-semibold text-indigo-400 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-indigo-500 hover:text-indigo-300">
                    <span>Upload a file</span>
                    <input id="file-upload" type="file" name="image" onChange={handleimage} class="sr-only" />
                  </label>
                  <p class="pl-1">or drag and drop</p>
                </div>
                <p class="text-xs/5 text-gray-400">PNG, JPG, GIF up to 10MB</p>
              </div>
            </div>

            {
              image ?
                <div className='w-full border border-dashed border-gray-400 rounded-lg p-3 mt-3'>
                  <img src={image} className=' ' alt="Why Choose Us Image" />
                </div>
                :
                
                <div className='w-full border border-dashed border-gray-400 rounded-lg p-3 mt-3'>
                  <img src={Image} className=' ' alt="Why Choose Us Image" />
                </div>
            }

          </div>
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


