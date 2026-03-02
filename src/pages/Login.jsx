import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../utils/auth";
import { Wallet } from "lucide-react";
import * as Motion  from "framer-motion";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        const user = loginUser({ email, password });

        if (!user) {
            setError("Invalid email or password");
            return;
        }

        if (user.role === "admin") {
            navigate("/admin-dashboard");
        } else {
            navigate("/user-dashboard");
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
            <div className="w-full max-w-4xl h-screen md:h-full justify-center items-center md:rounded-3xl shadow-2xl flex 
                        overflow-hidden backdrop-blur-xl  dark:bg-gray-800/70 border border-white/30 dark:border-gray-700">
                            
                
                {/* Left Side Branding */}
                <div className="hidden md:flex w-1/2 h-90 max-h-90 bg-linear-to-br from-indigo-600 to-purple-600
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


                {/* Right side Form */}
                <div
                    className=" md:max-w-md md:w-1/2 p-8 "
                >
                    <Motion.motion.div
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                    
                        className="md:hidden absolute top-0 right-0 w-screen h-40 text-white 
                        text-center flex-col justify-center items-center
                        bg-linear-to-br from-indigo-600 to-purple-600 rounded-b-3xl "
                    >
                        <Wallet size={70} className="mx-auto mt-10 opacity-80" />
                        <h1 className="text-xl font-bold opacity-80">FinTrack</h1>
                    </Motion.motion.div>

                    <h2 className="md:text-2xl text-4xl font-bold text-center text-gray-800 dark:text-white mb-6">
                        Welcome Back
                    </h2>

                    {error && (
                    <div className="mb-4 text-sm text-red-500 text-center">
                        {error}
                    </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4" >
                        <input
                            type="email"
                            placeholder="Email"
                            className="w-full p-3 rounded-xl bg-white/60 dark:bg-white/10 
                            border border-white/30 dark:border-white/10 
                            focus:outline-none focus:ring-2 focus:ring-purple-500 
                            dark:text-white"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full p-3 rounded-xl bg-white/60 dark:bg-white/10 
                            border border-white/30 dark:border-white/10 
                            focus:outline-none focus:ring-2 focus:ring-purple-500 
                            dark:text-white"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="submit"
                            className="w-full p-3 rounded-full 
                            bg-linear-to-br from-indigo-600 to-purple-600
                            text-white font-semibold 
                            hover:opacity-90 transition"
                        >
                            Login
                        </button>
                    </form>

                    <p className="text-sm text-center mt-6 text-gray-700 dark:text-gray-300">
                    Don’t have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-purple-600 dark:text-purple-400 font-medium hover:underline"
                    >
                        Sign up
                    </Link>
                    </p>
                </div>
            </div>    
        </Motion.motion.div>
    );
}