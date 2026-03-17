import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Eye, EyeOff } from 'lucide-react'
const Login = () => {

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })
  const [icon, setIcon] = useState(false);
  const [erros, setErros] = useState({})
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {}

    if (!loginData.email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!loginData.password) {
      newErrors.password = "Password is required";
    }
    setErros(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    })
  }
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/login", loginData)
      toast.success("Login Successful 🎉");
      console.log("login Response", response.data);

      // if (response.data.message === 'Login successful') {
        navigate('/dashboard')
      // }

    } catch (err) {
      toast.error("Something went wrong ❌");
    }
  }
  const handleIcon = () => {
    setIcon(!icon);
  }



  return (
    <>
      <div className='w-full mx-auto max-w-sm'>
        <div className='p-3  bg-white rounded-lg shadow'>
          <h1 className='text-center font-bold text-2xl py-4'>Login</h1>
          <form onSubmit={handleLogin}>

            <div>
              <input type="email"
                value={loginData.email}
                onChange={handleChange}
                name='email'
                className="w-full p-2 my-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder='Enter Email' />
              {
                erros.email && (
                  <p className="text-red-500 text-sm">{erros.email}</p>
                )
              }
            </div>

            <div className='relative'>
              <input
                type={icon ? 'text' : 'password'}
                value={loginData.password}
                onChange={handleChange}
                name='password'
                className="w-full p-2 my-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder='Enter Password' />
              {
                erros.password && (
                  <p className="text-red-500 text-sm">{erros.password}</p>
                )
              }
              <div className='absolute top-5 right-3'>
                <div onClick={handleIcon}>
                  {
                    icon ? (<Eye className='' size={18} />) : (<EyeOff className='' size={18} />)
                  }
                </div>
              </div>
            </div>

            <div>
              <button type="submit" className='w-full py-2 rounded bg-[#009579] text-white'>Login</button>
            </div>
            <div>
              <p className='text-center'>Don't have an account ? <Link className='underline text-blue-500' to='/'>Signup</Link> </p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login