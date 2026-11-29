import React from "react";
import SideBar from "./SideBar";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";

export default function Layout() {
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
