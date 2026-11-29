import React, { useContext } from "react";
import SideBar from "./SideBar";
import Header from "./Header";
import Footer from "./Footer";
import { Navigate, Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import { usercontext } from "../../MainContext";

export default function Layout() {
  const {token}=useContext(usercontext)
  if(!token){
    return <Navigate to={'/register'} replace/>
  }
  return (
    <>
    <ToastContainer position="bottom-right"/>
      <div className="grid grid-cols-[16%_auto] gap-5">
        <SideBar />
        <div className="relative">
          <Header />
          <Outlet />
          <Footer />
        </div>
      </div>
    </>
  );
}
