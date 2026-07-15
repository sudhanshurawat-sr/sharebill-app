import AppHeader from "@/components/AppHeader"
import Sidebar from "@/components/Sidebar"
import React from "react"
import { ImMenu } from "react-icons/im"
import { FaChartBar } from "react-icons/fa"
import { Link } from "react-router-dom"
import androidlogo from ".././assets/images/Androidlogo.svg"
import applogo from ".././assets/images/appStorelogo.svg"
import recipt from ".././assets/images/recipt.png"
import creategroupimg from ".././assets/images/createdgroupimg.png"
import avatarblue from ".././assets/images/avatar-blue.png"
import profieimg from ".././assets/images/userprofilepic.jpg"

const RecentActivity = () => {
  return (
    <>
      <AppHeader />
      <section className="flex gap-6">
        <Sidebar />
        <div className="w-140 border border-gray-300 shadow-[0_0_12px] shadow-black/20">
          <section className="bg-[#EEEEEE]">
            <h1 className="border-b border-gray-200 px-3 py-4 text-2xl font-semibold tracking-tight text-[#333333]">
              Recent activity
            </h1>
          </section>
          <div className="flex gap-10 px-4 py-4  border-b border-gray-200">
            <div>
              <img src={recipt} alt=" " className="absolute h-10" />
              <img
                src={avatarblue}
                alt=""
                className="relative top-6.5 left-7 h-5 rounded-full border-2 border-white"
              />
            </div>
             <div className="flex flex-col ">
                    <span className=" flex gap-1 text-base leading-none text-black">
                     <p className="font-semibold "> Mannujjwal R. </p> added <p className="font-semibold"> "Hash brown"</p> in <p className="font-semibold"> "thailand".</p>
                    </span>
                    <span className="flex gap-0.5 text-end  text-orange-500">
                      you owe INR250.00
                    </span>
                    <span className="flex gap-0.5 text-end text-[14px] text-[#a7a5a5] ">
                     jun 1
                    </span>
                  </div>
          </div>
          <div className="flex gap-10 px-4 py-4  border-b border-gray-200">
            <div>
              <img src={creategroupimg} alt=" " className="absolute h-10 rounded-full" />
              <img
                src={profieimg}
                alt=""
                className="relative top-6.5 left-7 h-5 rounded-full border-2 border-white"
              />
            </div>
             <div className="flex flex-col ">
                    <span className=" flex gap-1  leading-none text-black">
                     <p className="font-semibold "> You </p>  created the group <p className="font-semibold"> "thailand".</p>
                    </span>
                   
                    <span className="flex gap-0.5 text-end text-[14px] text-[#a7a5a5] ">
                     jun 1
                    </span>
                  </div>
          </div>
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
