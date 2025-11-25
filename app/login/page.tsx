"use client"
import React, { useState } from 'react'

const Login = () => {
    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        role: ""
    });

    function handleFormSubmit() {
        
    }

    console.log(data);
    return (
        <section className='flex items-center justify-center w-full h-screen'>
            <form
                action="submit"
                onSubmit={() => handleFormSubmit()}
                className="bg-indigo-500/20 w-[35vw] min-w-[350px] mx-auto p-8 rounded-2xl shadow-lg border border-indigo-300/50 backdrop-blur"
            >
                <h1 className="text-3xl font-semibold text-center text-indigo-700 mb-6">
                    Login To Slooze
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="font-medium text-gray-700">
                            Name
                        </label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Enter your name..."
                            value={data.name}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            className="border border-indigo-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            name="email"
                            type="email"
                            placeholder="Enter your email..."
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            className="border border-indigo-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>

                    {/* password */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            name="password"
                            type="password"
                            // placeholder="Enter your pas..."
                            value={data.password}
                            onChange={(e) => setData({ ...data, password: e.target.value })}
                            className="border border-indigo-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                    </div>

                    {/* Role */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="roles" className="font-medium text-gray-700">
                            Role
                        </label>
                        <select name="roles" id="" className='w-full h-full'  onChange={(e) => setData({...data, role: e.target.value}) }>
                            <option>Manager</option>
                            <option>Store Keeper</option>
                        </select>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="mt-8 w-full bg-indigo-600 hover:bg-intring;
    role?: string;digo-700 text-white py-3 rounded-xl text-lg font-medium transition-all shadow-md hover:shadow-lg cursor-pointer"
                >
                    Log In
                </button>
            </form>

        </section>
    )
}

export default Login