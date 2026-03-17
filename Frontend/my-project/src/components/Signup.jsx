import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import { toast } from 'react-toastify'
import { Eye, EyeOff } from 'lucide-react'
const Signup = () => {

    const [icon, setIcon] = useState(false);
    const [icon1, setIcon1] = useState(false);
    const [errors, setNewErros] = useState({});

    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        username: '',
        email: '',
        phone: '',
        gender: '',
        password: '',
        confirmpassword: ''
    })
    const navigate=useNavigate();
    const validateForm = () => {
        const newErros = {}

        if (!formData.firstname.trim()) {
            newErros.firstname = "First Name is required";
        }
        if (!formData.lastname.trim()) {
            newErros.lastname = "Last Name is required"
        }
        if (!formData.username.trim()) {
            newErros.username = "Username is required";
        }
        if (!formData.email) {
            newErros.email = "Email is required";
        }
        if (!formData.phone) {
            newErros.phone = "Phone number is required";
        }
        if (!formData.gender) {
            newErros.gender = "Please select a gender"
        }
        if (formData.password.length < 6) {
            newErros.password = "Password must be at least 6 characters"
        }
        if (formData.password !== formData.confirmpassword) {
            newErros.confirmpassword = "Passwords do not match"
        }
        setNewErros(newErros);
        return Object.keys(newErros).length === 0;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const hanldeSignup = async (e) => {
        e.preventDefault();
        console.log("Form Data:", formData);

        if (!validateForm()) {
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/api/signup", formData);
            toast.success("Signup Successful 🎉");
            console.log("API Response", response.data);
            console.log("created user successfully")
            if(response.data.message=="Signup successfull"){
                navigate("/login")
            }
            setFormData({
                firstname: '',
                lastname: '',
                username: '',
                email: '',
                phone: '',
                gender: '',
                password: '',
                confirmpassword: ''
            })
        } catch (err) {
            toast.error("Something went wrong ❌");
        }
    }

    const handleIcon = () => {
        setIcon(!icon)
    }

    const handleIcon1 = () => {
        setIcon1(!icon1)
    }

    return (
        <>
            <div className='w-full mx-auto max-w-lg'>
                <div className='p-3  bg-white rounded-lg shadow'>
                    <h1 className='text-center font-bold text-2xl py-4'>Signup</h1>
                    <form
                        onSubmit={hanldeSignup}
                    >

                        <div className="grid grid-cols-2 gap-4">

                            {/* First Name */}
                            <div>
                                <input
                                    type="text"
                                    name="firstname"
                                    value={formData.firstname}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Enter First Name"
                                />
                                {
                                    errors.firstname && (
                                        <p className="text-red-500 text-sm">{errors.firstname}</p>
                                    )
                                }
                            </div>
                            {/* Last Name */}
                            <div>
                                <input
                                    type="text"
                                    name="lastname"
                                    value={formData.lastname}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Enter Last Name"
                                />
                                {
                                    errors.lastname && (
                                        <p className="text-red-500 text-sm">{errors.lastname}</p>
                                    )
                                }
                            </div>

                            {/* Username */}
                            <div>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Enter Username"
                                />
                                {
                                    errors.username && (
                                        <p className="text-red-500 text-sm">{errors.username}</p>
                                    )
                                }
                            </div>

                            {/* Gender */}
                            <div>
                                <div className="flex items-center gap-4 border border-gray-300 rounded p-2">
                                
                                    <label className="flex items-center gap-1 text-gray-500">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value='male'
                                            checked={formData.gender === 'male'}
                                            onChange={handleChange}
                                            className="accent-[#009579]"
                                        />
                                        Male
                                    </label>

                                    <label className="flex items-center gap-1 text-gray-500">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value='female'
                                            checked={formData.gender === 'female'}
                                            onChange={handleChange}
                                            className="accent-[#009579]"
                                        />
                                        Female
                                    </label>

                                
                            </div>
                            <div>
                                {
                                    errors.gender && (
                                        <p className="text-red-500 text-sm">{errors.gender}</p>
                                    )
                                }
                            </div>
                            </div>
                            {/* Email */}
                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Enter Email"
                                />
                                {
                                    errors.email && (
                                        <p className="text-red-500 text-sm">{errors.email}</p>
                                    )
                                }
                            </div>

                            {/* Phone */}
                            <div>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Enter Phone"
                                />
                                {
                                    errors.phone && (
                                        <p className="text-red-500 text-sm">{errors.phone}</p>
                                    )
                                }
                            </div>
                            {/* Password */}
                            <div className='relative'>
                                <div>
                                    <input
                                        type={icon ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        placeholder="Enter Password"
                                    />
                                    {
                                        errors.password && (
                                            <p className="text-red-500 text-sm">{errors.password}</p>
                                        )
                                    }
                                </div>
                                <div className='absolute top-3 right-2'>
                                    <div onClick={handleIcon}>
                                        {
                                            icon ? (<Eye className='' size={18} />) : (<EyeOff className='' size={18} />)
                                        }
                                    </div>

                                </div>
                            </div>


                            {/* Confirm Password */}
                            <div className='relative'>
                                <input
                                    type={icon1 ? 'text' : 'password'}
                                    name="confirmpassword"
                                    value={formData.confirmpassword}
                                    onChange={handleChange}
                                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    placeholder="Confirm Password"
                                />
                                {
                                    errors.confirmpassword && (
                                        <p className="text-red-500 text-sm">{errors.confirmpassword}</p>
                                    )
                                }
                                <div className='absolute top-3 right-2'>
                                    <div onClick={handleIcon1}>
                                        {
                                            icon1 ? (<Eye className='' size={18} />) : (<EyeOff className='' size={18} />)
                                        }
                                    </div>
                                </div>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="w-full mt-4 py-2 rounded bg-[#009579] text-white"
                        >
                            Signup
                        </button>
                        <div>
                            <p className='text-center'>Already have an account ? <Link className='underline text-blue-500' to='/login'>Login</Link> </p>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Signup