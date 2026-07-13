import React from "react"
import google from ".././assets/images/google.png"
import primarylogo from ".././assets/images/splitwiseprimery.svg"
import { Link } from "react-router-dom"

const Signup = () => {
  return (
    <div className="mt-20 flex min-h-screen w-full justify-center gap-5  px-4 font-sans text-gray-700 ">
      <Link to="/home" className=" ">
        <img src={primarylogo} alt="" className="h-60  object-contain" />
      </Link>
      <div className="min-w">
        <h2 className="mb-4 font-bold tracking-wider text-gray-400">
          INTRODUCE YOURSELF
        </h2>

        <form>
          <div className="mb-6">
            <label className="mb-2 block text-xl font-semibold">
              Hi there! My name is
            </label>
            <input
              type="text"
              className="w-full rounded border border-gray-300 p-2 text-2xl focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-[20px]">
              Here’s my <span className="font-semibold">email address</span>:
            </label>
            <input
              type="email"
              className="w-full rounded border border-gray-300 px-2 text-[24px] focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-[20px]">
              And here’s my <span className="font-semibold">password</span>:
            </label>
            <input
              type="password"
              className="w-full rounded border border-gray-300 px-2 text-[24px] focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="mt-5 mb-6 flex items-center gap-3">
            <button
              type="submit"
              className="rounded border border-orange-600 bg-[#FF652F] px-3 py-2 text-[24px] font-medium text-white transition-colors hover:bg-[#ff490d] active:scale-95"
            >
              Sign me up!
            </button>
            <span className="text-[15px] text-gray-500">or</span>
            <button
              type="button"
              className="flex items-center gap-2 rounded border border-gray-300 bg-white px-2 py-1 text-[13px] font-medium text-gray-500 transition-colors hover:bg-[#f7f7f7] active:scale-95"
            >
              <img
                src={google}
                alt="Google logo"
                className="h-3 w-4 object-contain"
              />
              Sign up with Google
            </button>
          </div>
        </form>

        <p className="mb-5 text-[14px] text-[#008dd5]">
          By signing up, you accept the Splitwise{" "}
          <Link to="/" className="hover:underline">
            Terms of Service
          </Link>
          .
        </p>
      </div>
    </div>
  )
}

export default Signup
