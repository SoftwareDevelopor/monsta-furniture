import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import './admin.css'
import axios from 'axios'
import { usercontext } from '../../../MainContext'
import { toast } from 'react-toastify'
import { config } from '../../../configUtils/config'

export default function AdminProfile() {

  let [user, setuser] = useState("")

  let [count, setcount] = useState(1)

  let content = null

  let [imagename, setimagename] = useState("")

  let [image, setimage] = useState("")

  let { token } = useContext(usercontext)

  useEffect(() => {
    axios.post(`${import.meta.env.VITE_API_BASE_URL}api/admin/user/view-profile`, {}, {
      headers: {
        "authorization": `Bearer ${token}`
      }
    })
      .then((res) => {
        if (res.data.status == true) {
          toast.success(res.data.msg)
          setuser(res.data._data)
          console.log(res.data._data)
        }
        else {
          toast.warning(res.data.msg)
          setimage("")
        }
      }).catch(() => {
        toast.error("Something went wrong...!")
      })

  }, [token])

  let changeImage = async(e) => {
    const file=e.target.files[0]
    try {
      const compressedfile=await config(file)
      setimage(compressedfile)
      setimagename(e.target.files[0].name)
    } catch (error) {
      console.error(error)
      alert("Image Compression Failed...!")
    }
  }

  let submiteditedprofile = (e) => {
    e.preventDefault()
    axios.post(`${import.meta.env.VITE_API_BASE_URL}api/admin/user/update-profile`, e.target,
      {
        headers: {
          "authorization": `Bearer ${token}`
        }
      }
    ).then((response) => {
      if (response.data.status == true) {
        toast.success(response.data.msg)
        e.target.reset()
      }
      else {
        toast.info(response.data.msg)
      }
    }).catch(() => {
      toast.error("Something went wrong...!")
    })
  }

  let changepassword = (e) => {
    e.preventDefault()
    axios.post(`${import.meta.env.VITE_API_BASE_URL}api/admin/user/change-password`, e.target,
      {
        headers: {
          "authorization": `Bearer ${token}`
        }
      }
    ).then((response)=>{
      if(response.data.status==true){
        toast.success(response.data.msg)
      }
      else{
        toast.info(response.data.msg)
      }
      e.target.reset()
    }).catch(()=>{
      toast.error("Something went wrong...!")
    })
  }

  if (count == 1) {
    content = (
      <form action="" onSubmit={submiteditedprofile}>
        <div className="grid grid-cols-[35%_auto] gap-3 ">

          <div class="flex flex-col items-center gap-2 w-full my-3">
            <label for="dropzone-file" class="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:border-gray-600 dark:hover:border-gray-500">
              <div class="flex flex-col items-center justify-center pt-5 pb-6">
                <svg class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                </svg>
                <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">Click to upload
                </p>
                <p className='text-2xl font-semibold'> Drag and Drop</p>
              </div>
              <input id="dropzone-file" onChange={changeImage} type="file" name='image' class="hidden" />
            </label>

            {
              image &&
              <figure className='max-w-[150px] p-3  border border-gray-100'>
                <img src={image} alt={imagename} className='w-full rounded-xl' />
              </figure>
            }
          </div>

          <div className="flex flex-col gap-3">
            <div className="">
              <label htmlFor="name">Name</label>
              <input type="text" name="name" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-3 my-3' id="" placeholder='Name..' defaultValue={user?.name} />
            </div>
            <div className="">
              <label htmlFor="email">Email</label>
              <input type="email" name="email" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-3 my-3' id="" placeholder='Email..' defaultValue={user?.email} />
            </div>
            <div className="">
              <label htmlFor="mobile_number">Mobile Number</label>
              <input type="tel" name="mobile_number" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-3 my-3' id="" placeholder='Mobile Number..' defaultValue={user?.mobile_number} />
            </div>
          </div>
        </div>
        <button type="submit" className='text-center py-3 px-[30px] rounded-lg mt-3 text-white bg-[#451DB8]'>Update Profile</button>
      </form>
    )
  }
  if (count == 2) {
    content = (
      <form action="" onSubmit={changepassword}>
        <div className="flex flex-col gap-3">
          <div className="">
            <label htmlFor="current_password">Current Password</label>
            <input type="password" name="current_password" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-3 my-3' id="" />
          </div>
          <div className="">
            <label htmlFor="new_password">New Password</label>
            <input type="password" name="new_password" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-3 my-3' id="" />
          </div>
          <div className="">
            <label htmlFor="confirm_password">Confirm Password</label>
            <input type="password" name="confirm_password" className='w-full py-3 text-gray-400 shadow-sm rounded-lg border ps-3 my-3' id="" />
          </div>
        </div>

        <button type="submit" className='text-center py-3 px-[30px] rounded-lg text-white mt-3 bg-[#451DB8]'>Change Password</button>
      </form>
    )
  }

  return (
    <div className='gradient rounded-sm p-2'>

      <h3 className="text-lg border-b border-gray-400 py-3 mb-3">
        Home/
        <Link to="/admin-profile" className="text-blue-900 hover:text-blue-700">
          Admin Profile
        </Link>
      </h3>

      <div className="grid grid-cols-[30%_auto] gap-4 p-8">
        <div className=" rounded-lg flex flex-col justify-between h-[350px] bg-white shadow-lg">
          <div className="flex flex-col items-center justify-center pt-[40px]">
            <figure className='w-[90px] h-[90px] rounded-full border'>
              {/* <img src={imagepath} alt="" className='w-full h-full rounded-full border' /> */}
            </figure>
            <p>{user?.name}</p>
          </div>
          <div className=" bg-sky-500 rounded-b-md dark:bg-sky-50 p-5 h-[150px] flex flex-col gap-1">
            <h1>Contact Information :- </h1>
            <p>{user?.mobile_number}</p>
            <p>{user?.email}</p>
          </div>
        </div>
        <div className="rounded-lg h-[550px] bg-white shadow-lg p-5">
          <div className='flex items-center gap-[25px] text-xl font-semibold border-b-[0.1px] border-b-gray-300 px-0.5' id="default-tab" data-tabs-toggle="#default-tab-content" role="tablist">
            <button type="button" className={`pb-3 px-3 ${count == 2 ? "border-b-0" : "border-b-4 border-b-blue-600"}`} role='tab' data-bs-target=".active" onClick={() => setcount(1)}>Edit Profile</button>
            <button type="button" onClick={() => setcount(2)} className={`${count == 2 ? "border-b-4 border-b-blue-600" : ""} pb-3 px-3`} role='tab' data-bs-target=".changePassword">Change Password</button>
          </div>
          <div className='pt-3' id='default-tab-content'>
            {content}
          </div>
        </div>
      </div>
    </div>
  )
}
