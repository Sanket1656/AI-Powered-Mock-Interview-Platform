import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = () => {
    const navigate = useNavigate();
    const [savedUser, setSavedUser] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setSavedUser({
            ...savedUser,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!savedUser.email || !savedUser.password) {
            toast.error("All fields are required");
            return;
        }

        if (!storedUser) {
            toast.error("User Not Found");
            return;
        }

        if (storedUser.email !== savedUser.email) {
            toast.error("Email Not Match");
            return;
        }

        if (storedUser.password !== savedUser.password) {
            toast.error("Password Not Match");
            return;
        }

        toast.success("User Login Successfully");
        setTimeout(() => {
            navigate("/dashboard");
        }, 1500);
    }

    return (
        <div className="flex min-h-screen bg-white">
            {/* Left side - Form */}
            <div className="flex flex-1 flex-col justify-center px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-black rounded-lg"></div>
                            <span className="text-xl font-bold">InterviewAI</span>
                        </div>
                        <h2 className="mt-8 text-2xl font-bold leading-9 tracking-tight text-gray-900 border-none pb-0">
                            Sign in to your account
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Don't have an account?{' '}
                            <button onClick={() => navigate("/")} className="font-semibold text-black hover:text-gray-700 bg-transparent border-none p-0 cursor-pointer">
                                Register here
                            </button>
                        </p>
                    </div>

                    <div className="mt-10">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium leading-6 text-gray-900">
                                    Email address
                                </label>
                                <div className="mt-2">
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="name@company.com"
                                        value={savedUser.email}
                                        onChange={handleChange}
                                        className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-black sm:text-sm sm:leading-6 transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium leading-6 text-gray-900">
                                    Password
                                </label>
                                <div className="mt-2">
                                    <input
                                        name="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={savedUser.password}
                                        onChange={handleChange}
                                        className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-black sm:text-sm sm:leading-6 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        name="remember-me"
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                                    />
                                    <label htmlFor="remember-me" className="ml-3 block text-sm leading-6 text-gray-700">
                                        Remember me
                                    </label>
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="flex w-full justify-center rounded-md bg-black px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-black cursor-pointer transition-colors"
                                >
                                    Sign in
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Right side - Image/Graphic */}
            <div className="relative hidden w-0 flex-1 lg:block bg-gray-50">
                <div className="absolute inset-0 h-full w-full object-cover p-8">
                    <div className="h-full w-full rounded-3xl bg-black p-12 flex flex-col justify-between relative overflow-hidden">
                        {/* Abstract background shapes */}
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-10 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-4xl font-semibold text-white leading-tight mt-10">
                                Supercharge your <br />
                                interview process.
                            </h3>
                            <p className="mt-4 text-lg text-gray-300 max-w-md">
                                Generate tailored interview questions based on candidate skills, experience, and target company in seconds.
                            </p>
                        </div>
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center text-white font-bold">
                                    HR
                                </div>
                                <div>
                                    <p className="text-white font-medium m-0">Sarah Jenkins</p>
                                    <p className="text-gray-400 text-sm m-0">Talent Acquisition Lead</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login