import AppHeader from "@/components/AppHeader"
import Sidebar from "@/components/Sidebar"
import recipt from ".././assets/images/recipt.png"
import { IoMenu } from "react-icons/io5"
import { IoCalendar } from "react-icons/io5"
import { FaChartBar } from "react-icons/fa"
import { useState } from "react"
import { ImBin } from "react-icons/im"

const Allexpense = () => {
  const [activity, setActivity] = useState("menu")
  return (
    <>
      <AppHeader />
      <section className="flex gap-6">
        <Sidebar />
        <div className="w-140 border border-gray-300 shadow-[0_0_12px] shadow-black/20">
          <section className="bg-[#EEEEEE]">
            <div className="flex items-center justify-between px-4 py-3">
              <h1 className="text-2xl font-semibold tracking-tight text-[#333333]">
                All expenses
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
          </section>
          <div className="border-t border-b border-[#DDDDDD] bg-[#EEEEEE] px-3 py-0.5 text-start text-[11px] text-gray-600 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
            june 2026
          </div>

          <section className="group flex cursor-pointer justify-between border-b border-[#EEEEEE] px-4 py-2.5 pr-5">
            <div className="flex gap-2">
              <div className="flex flex-col text-gray-400 uppercase">
                <span className="text-[11px]">jun</span>
                <span className="text-[20px] leading-none">01</span>
              </div>
              <div>
                <img src={recipt} alt="" className="h-9" />
              </div>
              <div className="flex flex-col">
                <h1 className="decoratio leading-none font-semibold text-black group-hover:underline">
                  Hash brown
                </h1>
                <span className="w-min rounded bg-[#EEEEEE] px-1 text-[10px] leading-5 text-gray-500">
                  thailand
                </span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col">
                <span className="flex gap-0.5 text-[12px] tracking-wide text-gray-400">
                  Mannujjwal R. <p>paid</p>
                </span>
                <span className="flex justify-end gap-0.5 leading-none font-semibold tracking-tighter text-black uppercase">
                  <p className="leading-none font-semibold tracking-tight uppercase">
                    inr
                  </p>
                  1000.00
                </span>
              </div>
              <div className="flex flex-col">
                <span className="flex gap-1 text-[11px] tracking-wide text-gray-400">
                  Mannujjwal <p>lent you</p>
                </span>
                <span className="flex gap-0.5 leading-none font-semibold tracking-tight text-orange-500">
                  <p className="leading-none font-semibold tracking-tight uppercase">
                    inr
                  </p>
                  250.00
                </span>
              </div>
              <button className="absolute top-34 right-130 ml-2 text-red-600 opacity-0 group-hover:opacity-100">
                <ImBin className="text-red-600 underline" size={18} />
              </button>
            </div>
          </section>
        </div>

        {/*  */}

        <div className="w-45">
          <section className="mt-4 flex gap-1">
            <button
              onClick={() => setActivity("menu")}
              className={`rounded border px-1 py-0.5 ${
                activity === "menu"
                  ? "border-gray-200 border-b-gray-400 bg-[#DDDDDD] text-black"
                  : "bg-gray-50 text-[#CCCCCC]"
              }`}
            >
              <IoMenu size={17} />
            </button>
            <button
              onClick={() => setActivity("calendar")}
              className={`rounded border px-1 py-0.5 ${
                activity === "calendar"
                  ? "border-gray-200 border-b-gray-400 bg-[#DDDDDD] text-black"
                  : "bg-gray-50 text-[#CCCCCC]"
              }`}
            >
              <IoCalendar size={15} />
            </button>
            <button
              onClick={() => setActivity("chart")}
              className={`rounded border px-1 py-0.5 ${
                activity === "chart"
                  ? "border-gray-200 border-b-gray-400 bg-[#DDDDDD] text-black"
                  : "bg-gray-50 text-[#CCCCCC]"
              }`}
            >
              <FaChartBar size={15} />
            </button>
          </section>
          <section className="mt-4">
            {activity === "menu" ? (
              <>
                <h1 className="text-sm font-semibold tracking-tight text-[#999999] uppercase">
                  Your total balance
                </h1>

                <div className="mt-2 flex flex-col">
                  <span className="text-orange-500">you owe</span>
                  <span className="flex text-[29px] leading-6 font-semibold tracking-tight text-orange-500">
                    <p className="leading-6 font-semibold tracking-tight uppercase">
                      inr
                    </p>
                    250.00
                  </span>
                </div>
              </>
            ) : activity === "calendar" ? (
              <>
                <h1 className="text-sm font-semibold tracking-tight text-[#999999] uppercase">
                  Upcoming expenses
                </h1>
                <p className="mt-0.5 text-[12px] leading-5">
                  You have not added any recurring expenses yet
                </p>
              </>
            ) : (
              <>
                <h1 className="text-sm font-semibold tracking-tight text-[#999999] uppercase">
                  Trends this month
                </h1>
                <div className="mt-2 flex flex-col">
                  <h1 className="text-sm font-semibold tracking-tight text-gray-800">
                    Total you paid for
                  </h1>
                  <span className="flex text-[13px] text-[#999999]">
                    <p>$</p>0.00
                  </span>
                </div>
                <div className="mt-1.5 flex flex-col">
                  <h1 className="text-sm font-semibold tracking-tight text-gray-800">
                    Your total share
                  </h1>
                  <span className="flex text-[13px] text-[#999999]">
                    <p>$</p>0.00
                  </span>
                </div>
                <div className="mt-1.5 flex flex-col">
                  <h1 className="text-sm font-semibold tracking-tight text-gray-800">
                    Payments made
                  </h1>
                  <span className="flex text-[13px] text-[#999999]">
                    <p>$</p>0.00
                  </span>
                </div>
                <div className="mt-1.5 flex flex-col">
                  <h1 className="text-sm font-semibold tracking-tight text-gray-800">
                    Payments received
                  </h1>
                  <span className="flex text-[13px] text-[#999999]">
                    <p>$</p>0.00
                  </span>
                </div>
                <div className="mt-1.5 flex flex-col">
                  <h1 className="text-sm font-semibold tracking-tight text-gray-800">
                    Total change in balance
                  </h1>
                  <span className="flex gap-0.5 text-[13px] text-[#999999]">
                    +<p>$</p>0.00
                  </span>
                </div>
                <div className="mt-3 flex flex-col">
                  <h1 className="cursor-pointer text-sm tracking-tight text-[#0088CC] hover:text-[#005580] hover:underline">
                    View full charts
                  </h1>
                </div>
              </>
            )}
          </section>
        </div>
      </section>
    </>
  )
}

export default Allexpense
