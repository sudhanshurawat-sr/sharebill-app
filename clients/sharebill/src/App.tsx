import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from "./pages/Home"

import Dashboard from "./pages/Dashboard"
import RecentActivity from "./pages/RecentActivity"
import Allexpense from "./pages/Allexpense"
import ForgotPassword from "./pages/ForgotPassword"

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/dashboard" element={<Dashboard />}></Route>
          <Route path="/activity" element={<RecentActivity />}></Route>
          <Route path="/all" element={<Allexpense />}></Route>
          <Route path="/forgot" element={<ForgotPassword />}></Route>

        </Routes>
      </Router>
    </div>
  )
}

export default App
