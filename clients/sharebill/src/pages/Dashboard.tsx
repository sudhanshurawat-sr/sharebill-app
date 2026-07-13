import AppHeader from "@/components/AppHeader"
import Sidebar from "@/components/Sidebar"
import React from "react"
import { ImMenu } from "react-icons/im"
import { FaChartBar } from "react-icons/fa"
import { Link } from "react-router-dom"

const Dashboard = () => {
  return (
    <>
      <AppHeader />
      <section className="flex gap-6">
        <Sidebar />
        <div className="w-140 border border-gray-300 shadow-[0_0_12px] shadow-black/20">
          <section className="bg-[#EEEEEE]">
            <div className="flex items-center justify-between px-4 py-3">
              <h1 className="text-2xl font-semibold text-[#333333]">
                Dashboard
              </h1>
              <div className="flex gap-2">
                <button className="rounded border border-orange-600 border-b-[#bd3808] bg-[#FF652F] px-3 py-1.5 text-[15px] tracking-tight text-white text-shadow-2xs active:scale-95">
                  Add an expense
                </button>
                <button className="rounded border border-[#44bd9b] border-b-[#39A385] bg-[#5BC5A7] px-3 py-1.5 text-[15px] text-white text-shadow-2xs active:scale-95">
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
            <div className="flex">
              <button className="flex items-center gap-0.5 rounded-l border-t border-b border-l border-[#e0dfdf] bg-[#EEEEEE] px-1 text-[12px] text-[#333333]">
                <ImMenu className="text-[14px]" /> <span>view as list</span>
              </button>
              <button className="flex items-center gap-0.5 rounded-r border-t border-r border-b border-[#e0dfdf] bg-[#EEEEEE] px-1 text-[12px] text-[#333333]">
                <FaChartBar className="text-[14px]" /> <span>view chart</span>
              </button>
            </div>
            <h1 className="font-semibold tracking-tight text-[#999999] uppercase">
              you are owed
            </h1>
          </section>
          <section className="flex justify-between px-3">
            <div className="rounded bg-[#FF652F] pl-30 pr-1 text-white">
              <Link to="/friends/" className=" flex flex-col space-y-[-4px] ">
                <span className="font-semibold text-base text-end">Mannujjwal R.</span>
                <span className="text-end text-[14px] ">INR250.00</span>
              </Link>
            </div>
            <span className="tracking-tight text-[#999999]">
              You are not owed anything
            </span>
          </section>
        </div>
      </section>
    </>
  )
}

export default Dashboard
