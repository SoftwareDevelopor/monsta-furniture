"use client";
import { logout } from "@/app/slice/UserSlice";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import MyOrders from "../MyOrdersComponent/MyOrders";

export default function Mydashboar() {

  let router = useRouter()
  let [changeContent, setChangeContent] = useState(1);
  let content = null;
  let [user, setuser] = useState({})
  let [userdetailsupdate, setuserdetailsupdate] = useState(false)

  let dispatch = useDispatch()
  let Logout = () => {
    dispatch(logout())
    router.push('/login-register')
  }
  let token = useSelector((state) => {
    return state.userdetails.token
  })

  useEffect(() => {
    if (token) {
      axios.post(`${process.env.base_url}api/website/user/view-user-profile`, {}, {
        headers: {
          'authorization': `Bearer ${token}`
        }
      })
        .then((response) => {
          if (response.data.status == true) {
            toast.success(response.data.msg)
            setuser(response.data._data)
          }
          else {
            toast.info(response.data.msg)
          }
        })
        .catch(() => {
          toast.error("Something went wrong...!")
        })
    }
  }, [token, userdetailsupdate])

  let handleUpdateUserProfile = (e) => {
    e.preventDefault()
    axios.post(`${process.env.base_url}api/website/user/update-user-profile`, e.target, {
      headers: {
        'authorization': `Bearer ${token}`
      }
    })
      .then((response) => {
        if (response.data.status == true) {
          toast.success(response.data.msg)
          setuserdetailsupdate(!userdetailsupdate)
        } else {
          toast.info(response.data.msg)
        }
      }).catch(() => {
        toast.error("Something went wrong...!")
      })
  }

  let handlechangepassword = (e) => {
    e.preventDefault()
    axios.post(`${process.env.base_url}api/website/user/change-password`, e.target, {
      headers: {
        'authorization': `Bearer ${token}`
      }
    })
      .then((response) => {
        if (response.data.status == true) {
          toast.success(response.data.msg)
        }
        else {
          toast.info(response.data.msg)
        }
      }).catch(() => {
        toast.error("Something went wrong...!")
      })
  }


  if (changeContent == 1) {
    content = (
      <div className="" id="dashboard">
        <h2 className="text-xl font-bold mb-4">My Dashboard</h2>
        <p className="text-lg font-semibold">From your account dashboard, you can easily check & view your recent orders and manage your shipping and billing address, and edit your password and account details.</p>
      </div>
    )
  }

  else if (changeContent == 2) {
    content = (
      <MyOrders />
    )
  }

  else if (changeContent == 3) {
    content = (
      <div className="" id="profile">
        <h2 className="text-xl font-bold mb-4">Profile</h2>
        <p className="text-lg font-semibold">Manage your account profile information.</p>
        <form className="border p-4 rounded-sm border-gray-300" onSubmit={handleUpdateUserProfile}>
          <div className="">
            <label htmlFor="">Full Name</label>
            <input type="text" name="name" defaultValue={token || user ? user.name : 'guest'} className="w-full border border-gray-300 rounded-sm p-2 mt-1" />
          </div>
          <div className="mt-4">
            <label htmlFor="">Email Address</label>
            <input type="email" name="email" defaultValue={token || user ? user.email : 'guest@gmail.com'} className="w-full border border-gray-300 rounded-sm p-2 mt-1" />
          </div>
          <div className="mt-4">
            <label htmlFor="">Mobile Number</label>
            <input type="tel" name="mobile_number" defaultValue={token || user ? user.mobile_number : '1234567890'} className="w-full border border-gray-300 rounded-sm p-2 mt-1" />
          </div>
          <div className="mt-4">
            <label htmlFor="">Address</label>
            <input type="text" name="user_address" defaultValue={token || user ? user.user_address : 'Your Address Info..'} className="w-full border border-gray-300 rounded-sm p-3 mt-1" />
          </div>
          <button type="submit" className="mt-4 bg-[#c09578] text-white rounded-4xl px-4 py-2">Update Profile</button>
        </form>
      </div>
    )
  }

  else if (changeContent == 4) {
    content = (
      <div className="" id="change_password">
        <h2 className="text-xl font-bold mb-4">Change Password</h2>
        <p className="text-lg font-semibold">Update your account password.</p>
        <form className="border p-4 rounded-sm border-gray-300" onSubmit={handlechangepassword}>
          <div className="">
            <label htmlFor="">Current Password</label>
            <input type="password" className="w-full border border-gray-300 rounded-sm p-2 mt-1" />
          </div>
          <div className="mt-4">
            <label htmlFor="">New Password</label>
            <input type="password" className="w-full border border-gray-300 rounded-sm p-2 mt-1" />
          </div>
          <div className="mt-4">
            <label htmlFor="">Confirm New Password</label>
            <input type="password" className="w-full border border-gray-300 rounded-sm p-2 mt-1" />
          </div>
          <button type="submit" className="mt-4 bg-[#c09578] text-white rounded-4xl px-4 py-2">Change Password</button>
        </form>
      </div>
    )
  }



  return (
    <>
      <div className="max-w-full  text-black">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-3xl font-semibold text-center">My Dashboard</h1>
          <nav
            className="flex justify-center items-center border-b py-3 bg-white"
            aria-label="Breadcrumb"
          >
            <ul className="inline-flex items-center space-x-2 rtl:space-x-reverse list-none">
              <li className="inline-flex items-center">
                <Link
                  href="/"
                  className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <svg
                    className="rtl:rotate-180 w-3 h-3 text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 9 4-4-4-4"
                    />
                  </svg>
                  <Link
                    href="#"
                    className="text-sm font-medium ms-2 text-[#c09578]"
                  >
                    My Dashboard
                  </Link>
                </div>
              </li>
            </ul>
          </nav>

          <div className="grid lg:grid-cols-[25%_auto] sm:grid-cols-[40%_auto] grid-cols-1 gap-6 py-6 px-2">
            <div className="flex flex-col gap-1" data-tabs-toggle="#default-tab-content" role="tablist">
              <div id="dashboard" className="text-center w-full py-3 rounded-sm bg-[#c09578] cursor-pointer" data-tabs-target="#dashboard" onClick={() => setChangeContent(1)} role="tab">My Dashboard</div>
              <Link href={'/my-dashboard/#orders'}>
                <div id="order" className="text-center w-full py-3 rounded-sm bg-black group text-white hover:bg-[#c09578] cursor-pointer" data-tabs-target="#order" role="tab" onClick={() => setChangeContent(2)}>Orders</div>
              </Link>
              <Link href={'/my-dashboard/#profile'}>
                <div id="profile" className="text-center w-full py-3 rounded-sm bg-black text-white group hover:bg-[#c09578] cursor-pointer" data-tabs-target="#profile" role="tab" onClick={() => setChangeContent(3)}>My Profile</div>
              </Link>
              <div id="change_password" className="text-center w-full py-3 rounded-sm bg-black text-white group hover:bg-[#c09578] cursor-pointer" data-tabs-target="#change_password" role="tab" onClick={() => setChangeContent(4)}>Change Password</div>
              <div className="text-center w-full py-3 rounded-sm bg-black text-white group hover:bg-[#c09578] cursor-pointer" onClick={() => Logout()}>Logout</div>
            </div>
            <div id="default-tab-content">
              {content}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
