import AppHeader from "@/components/AppHeader"
import Sidebar from "@/components/Sidebar"
import React from "react"
import { ImMenu } from "react-icons/im"
import { FaChartBar } from "react-icons/fa"
import { Link } from "react-router-dom"
import androidlogo from ".././assets/images/Androidlogo.svg"
import applogo from ".././assets/images/appStorelogo.svg"

const RecentActivity = () => {
  return (
    <>
      <AppHeader />
      <section className="flex gap-6">
        <Sidebar />
        <div className="w-140 border border-gray-300 shadow-[0_0_12px] shadow-black/20">
          <section className="bg-[#EEEEEE]"></section>
        </div>
        <div className="w-45">
          <h1 className="mt-3.5 text-[13px] font-semibold text-[#999999] uppercase">
            splitwise on the go
          </h1>
          <p className="text-[13px] tracking-tight text-[#333333]">
            Get the free Splitwise app and add IOUs from anywhere:
          </p>
          <div className="mt-2 flex flex-col gap-2">
            <img src={applogo} alt="" className="" />
            <img src={androidlogo} alt="" />
          </div>
        </div>
      </section>
    </>
  )
}

export default RecentActivity
