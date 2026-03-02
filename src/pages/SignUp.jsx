import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { registerUser } from "../utils/auth";
import { Wallet } from "lucide-react";
import * as Motion  from "framer-motion";

export default function Signup() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!name || !email || !password || !confirmPassword) {
        setError("All fields are required.");
        return;
        }

        if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
        }

        const success = registerUser({
        name,
        email,
        password,
        role: "user",
        });

        if (success) {
        navigate("/user-dashboard");
        } else {
        setError("User already exists.");
        }
    };

    return (
        <Motion.motion.div 
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1}}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            
            className="min-h-screen flex items-center justify-center 
            bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 
            dark:from-slate-900 dark:via-slate-950 dark:to-black"
        >
            
            <div className="w-full max-w-4xl h-screen md:h-full justify-center items-center  md:rounded-3xl shadow-2xl flex 
                        overflow-hidden backdrop-blur-xl dark:bg-gray-800/70 border border-white/30 dark:border-gray-700"
                        >

                {/* Left Side Branding */}
                <div className="hidden md:flex w-1/2 h-135 max-h-135 bg-linear-to-br from-indigo-600 to-purple-600
                                    items-center justify-center text-white p-10 rounded-br-4xl rounded-tr-4xl ">
                        <div className="text-center">
                            <div className="animate-pulse">
                                <Wallet size={70} className="mx-auto mb-2 " />
                                <h1 className="text-2xl font-bold">FinTrack</h1>
                            </div>

                            <p className="mt-3 text-sm opacity-80">
                                Track smarter. Grow better.
                            </p>
                        </div>
                </div>
                
                {/* Right Side */}
                <div className="w-full md:max-w-md md:w-1/2 p-8 mx-auto">
                    
                    {/* background designs */}
                    <div className="md:hidden absolute -top-7 -right-7  w-30 h-30
                                    bg-linear-to-br from-indigo-500 to-purple-500 rounded-full "
                                    ></div>
                    <div className="md:hidden absolute top-0 -right-30 w-45 h-45
                                    bg-linear-to-br from-indigo-400 to-purple-400 rounded-full "
                                    ></div>

                                    
                    <h2 className="md:text-2xl text-4xl font-bold text-gray-800 dark:text-white text-center mb-6">
                        Create Account
                    </h2>

                    {error && (
                    <div className="mb-4 text-sm text-red-500 text-center">
                        {error}
                    </div>
                    )}

                    

                    
                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
                            Full Name
                            </label>
                            <input
                            type="text"
                            className="w-full px-4 py-2 rounded-xl bg-white/60 dark:bg-gray-700/60 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
                            Email
                            </label>
                            <input
                            type="email"
                            className="w-full px-4 py-2 rounded-xl bg-white/60 dark:bg-gray-700/60 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
                            Password
                            </label>
                            <input
                            type="password"
                            className="w-full px-4 py-2 rounded-xl bg-white/60 dark:bg-gray-700/60 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 dark:text-gray-300 mb-1">
                            Confirm Password
                            </label>
                            <input
                            type="password"
                            className="w-full px-4 py-2 rounded-xl bg-white/60 dark:bg-gray-700/60 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-2 rounded-full bg-linear-to-br from-indigo-600 to-purple-600 hover:bg-blue-700 cursor-pointer text-white font-medium transition"
                        >
                            Sign Up
                        </button>
                    </form>

                    <p className="mt-6 text-sm text-center text-purple-600 dark:text-purple-400">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-blue-600 hover:underline font-medium"
                        >
                            Login
                        </Link>
                    </p>
                    
                    {/* background designs */}
                    <div className="md:hidden absolute -buttom-10  w-200 h-190
                                    bg-linear-to-br from-indigo-500 to-purple-500 rounded-full "
                                    ></div>
                    <div className="md:hidden absolute -buttom-10 right-0  w-200 h-200
                                    bg-linear-to-br from-indigo-400 to-purple-400 rounded-full "
                                    ></div>

                </div>
            </div>
        </Motion.motion.div>
    );
}