import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    })

    const handleRegister = (e) => {
        e.preventDefault();

        if (!user.email || !user.password) {
            toast.error("All fields are required");
            return;
        }

        localStorage.setItem('user', JSON.stringify(user));
        toast.success("User Registred Successfully");
        setTimeout(() => {
            navigate("/login");
        }, 1500);
    }

    return (
        <div className="flex min-h-screen bg-white">
            {/* Left side - Image/Graphic */}
            <div className="relative hidden w-0 flex-1 lg:block bg-gray-50">
                <div className="absolute inset-0 h-full w-full object-cover p-8">
                    <div className="h-full w-full rounded-3xl bg-blue-600 p-12 flex flex-col justify-between relative overflow-hidden">
                        {/* Abstract background shapes */}
                        <div className="absolute top-0 left-0 -ml-20 -mt-20 w-96 h-96 rounded-full bg-white opacity-10 blur-3xl"></div>
                        <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-80 h-80 rounded-full bg-black opacity-20 blur-3xl"></div>

                        <div className="relative z-10 flex items-center gap-2">
                            <div className="h-8 w-8 bg-white rounded-lg"></div>
                            <span className="text-xl font-bold text-white">InterviewAI</span>
                        </div>

                        <div className="relative z-10 mb-10">
                            <h3 className="text-5xl font-bold text-white leading-tight">
                                Join the future of <br />
                                hiring today.
                            </h3>
                            <p className="mt-6 text-xl text-blue-100 max-w-lg font-light">
                                Create an account and start generating precise, targeted interview questions for your candidates instantly.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Form */}
            <div className="flex flex-1 flex-col justify-center px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div>
                        <div className="flex items-center gap-2 lg:hidden mb-8">
                            <div className="h-8 w-8 bg-black rounded-lg"></div>
                            <span className="text-xl font-bold">InterviewAI</span>
                        </div>
                        <h2 className="mt-2 text-2xl font-bold leading-9 tracking-tight text-gray-900 border-none pb-0">
                            Create your account
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Already have an account?{' '}
                            <button onClick={() => navigate("/login")} className="font-semibold text-blue-600 hover:text-blue-500 bg-transparent border-none p-0 cursor-pointer">
                                Sign in here
                            </button>
                        </p>
                    </div>

                    <div className="mt-10">
                        <form onSubmit={handleRegister} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium leading-6 text-gray-900">
                                    Email address
                                </label>
                                <div className="mt-2">
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="name@company.com"
                                        value={user.email}
                                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                                        className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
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
                                        value={user.password}
                                        onChange={(e) => setUser({ ...user, password: e.target.value })}
                                        className="block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    className="flex w-full justify-center rounded-md bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer transition-colors mt-8"
                                >
                                    Create account
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register