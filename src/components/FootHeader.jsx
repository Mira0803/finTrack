import {
        MessageCircle,
        LineChart,
        User,
        Home,
        ShoppingBag,
        Gift,

        } from "lucide-react";

export default function UserDashboardHeader() {
    

    return (

        <div className="fixed bottom-0 w-full max-w-md flex items-center justify-between px-6 p-4 sm:p-6 pb-4 bg-white dark:bg-slate-950">

                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                    <Home className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>

                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                    <ShoppingBag className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>

                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                    <Gift className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>

                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                    <LineChart className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>

                <button className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer">
                    <User className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </button>
            
        </div>
    );
}
