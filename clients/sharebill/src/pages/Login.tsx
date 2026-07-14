import Header from "@/components/Header"
import React from "react"
import googlelogo from ".././assets/images/google.png"
import backround from ".././assets/images/backround.png"
import { Link } from "react-router-dom"
import Footer from "@/components/Footer"

const Login = () => {
  return (
    <>
      <Header />
      <div className="flex min-h justify-center ">
        <img src={backround} alt="" className="absolute h-180 w-full" />

        <div className="relative mt-10 max-h-min w-[38vw] rounded-xl border border-gray-100 bg-white px-15 py-10 shadow-sm">
          <h1 className="mb-6 text-3xl font-normal text-gray-800">Log in</h1>

          <form className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-xl font-light text-gray-800">
                Email address
              </label>
              <input
                id="email"
                type="email"
                className="w-full rounded border border-gray-300 px-3 py-2 text-lg text-black transition-colors outline-none focus:border-[#18A582] focus:ring-1 focus:ring-[#18A582]"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xl font-light text-gray-800">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="w-full rounded border border-gray-300 px-3 py-2 text-lg text-black transition-colors outline-none focus:border-[#18A582] focus:ring-1 focus:ring-[#18A582]"
                required
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="hover:-translate-y w-full rounded bg-[#18A582] px-5 py-2 text-[17px] font-bold text-white shadow-[0_3px_0_#9695A5] hover:translate-y-[3px] hover:shadow-[0_4px_0_#9695A5] hover:shadow-none"
              >
                Log in
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/forgot"
              className="text-[17px] font-semibold text-[#18A582] hover:underline"
            >
              Forgot your password?
            </Link>
          </div>

          <div className="relative mt-8 mb-8 flex items-center justify-center">
            <div className="w-16 border-t border-gray-200"></div>
            <span className="bg-white px-4 text-xl font-medium text-gray-400">
              or
            </span>
            <div className="w-16 border-t border-gray-200"></div>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded border border-gray-300 bg-white px-5 py-2 text-[17px] font-bold text-gray-800 shadow-[0_2px_0_#9695A5] hover:-translate-y-[1px] hover:translate-y-[2px] hover:shadow-[0_3px_0_#9695A5] hover:shadow-none"
          >
            <img src={googlelogo} alt="" className="h-5 object-contain" />
            Sign in with Google
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Login
