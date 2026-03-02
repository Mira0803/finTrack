import { Bell, MessageCircle } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
import { getCurrentUser } from "../utils/auth";

export default function UserDashboardHeader() {
    const user = getCurrentUser();
    const firstLetter = user?.name.charAt(0)?.toUpperCase();

    return (
        <div className="flex items-center justify-between p-4 sm:p-6 pb-4">
        
            {/* Left Side */}
            <div className="flex items-center gap-3">
                
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                    {firstLetter}
                </div>

                {/* Greeting */}
                <div>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
                    Hi, {user?.name}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    Welcome back
                </p>
                </div>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3">
                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>

                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                <MessageCircle className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
                <DarkModeToggle />
            </div>
        </div>
    );
}
