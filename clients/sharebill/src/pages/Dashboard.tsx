import AppHeader from "@/components/AppHeader"
import Sidebar from "@/components/Sidebar"
import React, { useState } from "react"
import { ImMenu } from "react-icons/im"
import { FaChartBar } from "react-icons/fa"
import { Link } from "react-router-dom"
import androidlogo from ".././assets/images/Androidlogo.svg"
import applogo from ".././assets/images/appStorelogo.svg"
import avatarblue from ".././assets/images/avatar-blue.png"

const Dashboard = () => {
  const [dasboard, setDashboard] = useState("list")
  return (
    <>
      <AppHeader />
      <section className="flex gap-6">
        <Sidebar />
        <div className="w-140 border border-gray-300 shadow-[0_0_12px] shadow-black/20">
          <section className="bg-[#EEEEEE]">
            <div className="flex items-center justify-between px-4 py-3">
              <h1 className="text-2xl font-semibold tracking-tight text-[#333333]">
                Dashboard
              </h1>
              <div className="flex gap-2">
                <button className="rounded border border-orange-600 border-b-[#bd3808] bg-[#FF652F] px-3 py-1.5 text-[15px] tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] text-shadow-2xs active:scale-95">
                  Add an expense
                </button>
                <button className="rounded border border-[#44bd9b] border-b-[#39A385] bg-[#5BC5A7] px-3 py-1.5 text-[15px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] text-shadow-2xs active:scale-95">
                  Settle up
                </button>
              </div>
            </div>
            <div className="flex justify-around border-t border-b border-[#e0dfdf] py-1">
              <div className="text-center text-[12px] text-[#999999]">
                <h1 className="text-[13px]">total balance</h1>
                <span>$0.00*</span>
              </div>
              <div className="border-r border-l border-[#e0dfdf] px-15 text-center text-[12px] text-[#999999]">
                <h1 className="text-[13px]">you owe</h1>
                <span>$0.00*</span>
              </div>
              <div className="text-center text-[12px] text-[#999999]">
                <h1 className="text-[13px]">you are owed</h1>
                <span>$0.00*</span>
              </div>
            </div>
            <div className="py-0.5 text-center text-[12px] text-[#999999]">
              * You have balances in multiple currencies.
            </div>
          </section>
          <section className="flex justify-between px-4 py-3">
            <h1 className="font-semibold tracking-tight text-[#999999] uppercase">
              you owe
            </h1>
            <div className="ml-10 flex">
              <button
                onClick={() => setDashboard("list")}
                className={`flex items-center gap-0.5 rounded-l border-t border-b border-l px-1 text-[12px] ${
                  dasboard === "list"
                    ? "border-[#e0dfdf] bg-[#EEEEEE] text-[#333333]"
                    : "border-[#DDDDDD] text-[#b1afaf]"
                }`}
              >
                <ImMenu className="text-[16px]" /> <span>view as list</span>
              </button>
              <button
                onClick={() => setDashboard("chart")}
                className={`flex items-center gap-0.5 rounded-r border-t border-r border-b px-1 text-[12px] ${
                  dasboard === "chart"
                    ? "border-[#e0dfdf] bg-[#EEEEEE] text-[#333333]"
                    : "border-[#DDDDDD] text-[#b1afaf]"
                }`}
              >
                <FaChartBar className="text-[15px]" /> <span>view chart</span>
              </button>
            </div>
            <h1 className="font-semibold tracking-tight text-[#999999] uppercase">
              you are owed
            </h1>
          </section>
          <section className="mt-1.5 flex justify-between px-3">
            {dasboard === "chart" ? (
              <>
                <div className="rounded bg-[#FF652F] pr-1 pl-22 text-white">
                  <Link
                    to="/friends/"
                    className="flex cursor-pointer flex-col py-1 hover:underline"
                  >
                    <span className="text-end text-base leading-none font-semibold">
                      Mannujjwal R.
                    </span>
                    <span className="text-end text-[14px]">INR250.00</span>
                  </Link>
                </div>
                <span className="py-1.5 tracking-tight text-[#999999]">
                  You are not owed anything
                </span>
              </>
            ) : (
              <>
                <Link
                  to="/friends/"
                  className="flex flex-1 items-center gap-3 border-r border-[#ecebeb] py-1.5 hover:bg-gray-50"
                >
                  <div className="h-8 w-8 rounded-full border border-gray-300 bg-gray-700">
                    <img
                      src={avatarblue}
                      alt=""
                      className="rounded-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base leading-none text-black">
                      Mannujjwal Rathore
                    </span>
                    <span className="flex gap-0.5 text-end text-[14px] font-semibold text-orange-600">
                      <p className="text-sm font-normal">you owe</p>INR250.00
                    </span>
                  </div>
                </Link>
                <span className="flex-1 py-1.5 text-end tracking-tight text-[#999999]">
                  You are not owed anything
                </span>
              </>
            )}
          </section>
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

export default Dashboard
