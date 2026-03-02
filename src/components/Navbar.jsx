import { Search, Bell, Menu } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";


export default function Navbar({ setIsOpen }) {
  return (
    <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 px-4 sm:px-6 lg:px-8 py-4 transition-colors duration-300">
      
      {/* Top Row */}
      <div className="flex items-center justify-between gap-4">

        {/* Left Section */}
        <div className="flex items-center gap-3">

          {/* Hamburger (Mobile Only) */}
          <button
            className="lg:hidden p-2 dark:hover:bg-slate-700 rounded-lg transition-colors"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6 dark:text-slate-300" />
          </button>

          {/* Title */}
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
              Dashboard
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Welcome back, Admin
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* Search (Hidden on small mobile) */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 w-64 lg:w-80 border border-slate-300 dark:border-slate-600 rounded-lg 
                bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <Bell className="w-6 h-6 text-slate-600 dark:text-slate-300" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Profile (Hide text on small screens) */}
          <div className="flex items-center gap-2 sm:gap-3 sm:pl-4 sm:border-l sm:border-slate-200 dark:border-slate-700">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Sarah Johnson
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Super Admin
              </p>
            </div>

            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              SJ
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DarkModeToggle />
          </div>


        </div>
      </div>
    </div>
  );
}
