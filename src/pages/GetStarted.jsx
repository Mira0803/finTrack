import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import * as Motion  from "framer-motion";


export default function GetStared() {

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
                <div className="hidden md:flex w-1/2 h-90 max-h-90 bg-linear-to-br from-indigo-600 to-purple-600
                            items-center justify-center text-white p-10 rounded-br-4xl rounded-tr-4xl "
                >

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
                    <div>
                        <h2 className="md:text-2xl text-4xl font-bold text-gray-800 dark:text-white text-center">Get Started</h2>

                        <p className="text-smtext-gray md:mb-8 mb-15 dark:text-gray-300 text-center">
                            Start with sign up or sign in
                        </p>
                    </div>

                    <div className="space-y-4">
                        <Link
                        to="/signup"
                        className="block text-center py-3 rounded-full bg-linear-to-br from-indigo-600 to-purple-600 hover:opacity-80 text-white font-medium transition"
                        >
                        Sign Up
                        </Link>

                        <Link
                        to="/login"
                        className="block text-center py-3 rounded-full border border-purple-600 text-purple-700 hover:bg-linear-to-br from-indigo-600/30 to-purple-600/30 
                            hover:text-white font-medium transition"
                        >
                        Sign In
                        </Link>
                    </div>

                     {/* background designs */}
                    <div className="md:hidden absolute -top-7 -right-7  w-30 h-30
                                    bg-linear-to-br from-indigo-500 to-purple-500 rounded-full "
                                    ></div>
                    <div className="md:hidden absolute top-0 -right-30 w-45 h-45
                                    bg-linear-to-br from-indigo-400 to-purple-400 rounded-full "
                                    ></div>
                    <div className="md:hidden absolute top-130 left-0  w-200 h-190
                                    bg-linear-to-br from-indigo-500 to-purple-500 rounded-full "
                                    ></div>
                    <div className="md:hidden absolute top-130 right-0  w-200 h-200
                                    bg-linear-to-br from-indigo-400 to-purple-400 rounded-full "
                                    ></div>
                </div>
            </div>    
        </Motion.motion.div>
    );
}