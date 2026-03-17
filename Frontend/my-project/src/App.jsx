import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Signup from './components/Signup'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = () => {
  return (
    <>
      <BrowserRouter>
        <div className='flex justify-center items-center h-screen '>
          <Routes>
            <Route path='/' element={<Signup />} />
            <Route path='/login' element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
        {/* Toast Container */}
        <ToastContainer position="top-right" autoClose={3000} />
      </BrowserRouter>

    </>
  )
}

export default App