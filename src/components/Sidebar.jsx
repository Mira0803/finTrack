import {
  LayoutDashboard,
  ArrowLeftRight,
  Users,
  Wallet,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import * as Motion from "framer-motion";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ArrowLeftRight, label: "Transactions", active: false },
  { icon: Users, label: "Users", active: false },
  { icon: Wallet, label: "Accounts", active: false },
  { icon: CreditCard, label: "Payments", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate()

  return (
    <>
      {/* Overlay (Mobile Only) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <Motion.motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`
              fixed left-0 top-0 h-screen 
              bg-white dark:bg-slate-900 
              text-slate-900 dark:text-white 
              border-r border-slate-200 dark:border-slate-800
              flex flex-col z-50
              transform transition-all duration-300

          w-30 sm:w-64
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>

            {/* Hide text on small screens */}
            <div className="hidden sm:block">
              <h1 className="font-semibold text-lg">FinTrack</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Admin Portal</p>
            </div>
          </div>

          {/* Close button mobile */}
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <Motion.motion.nav 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.07
              }
            }
          }}
          className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Motion.motion.button
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.07
                    }
                  }
                }}
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  item.active
                  ? "bg-linear-to-r from-blue-500 to-purple-600 text-white"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />

                {/* Hide labels on small screens */}
                <span className="font-medium hidden sm:inline">
                  {item.label}
                </span>
              </Motion.motion.button>
            );
          })}
        </Motion.motion.nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <button 
            onClick={() => { localStorage.removeItem("currentUser"); navigate("/login");}}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg 
                text-slate-600 dark:text-slate-300 hover:bg-slate-100 
                dark:hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium hidden sm:inline">
              Logout
            </span>
          </button>
        </div>
      </Motion.motion.div>
    </>
  );
}
