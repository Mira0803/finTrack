

import { Plus, Send, Download, BarChart3, Gift, Wallet } from "lucide-react";

/* Button Component */
function QuickActionButton({ icon, label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="flex flex-col items-center gap-2 p-4 rounded-2xl 
                bg-white dark:bg-slate-900 
                shadow-sm hover:shadow-md 
                dark:shadow-slate-900/40
                border border-transparent dark:border-slate-800
                transition active:scale-95 cursor-pointer"
            >
                <div className="w-14 h-14 rounded-xl 
                    bg-linear-to-br from-blue-50 to-purple-50 
                    dark:from-slate-800 dark:to-slate-700
                    flex items-center justify-center">
                        {icon}
                </div>

                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
                    {label}
                </span>
        </button>
    );
}

/* Main Component */
export default function QuickActions() {
    return (
        <div className="bg-white dark:bg-slate-900 
            rounded-2xl shadow-sm dark:shadow-slate-900/40
            border border-transparent dark:border-slate-800
            p-4 sm:p-6 mb-6 mx-4 sm:mx-6 transition-colors duration-300">

            <div className="grid grid-cols-3 sm:grid-cols-3 gap-4">
                <QuickActionButton
                icon={<Plus className="w-7 h-7 text-blue-600 dark:text-blue-400" />}
                label="Add Expense"
                />

                <QuickActionButton
                icon={<Send className="w-7 h-7 text-purple-600 dark:text-purple-400" />}
                label="Send Money"
                />

                <QuickActionButton
                icon={<Wallet className="w-7 h-7 text-green-600 dark:text-green-400" />}
                label="Safe "
                />

                <QuickActionButton
                icon={<Download className="w-7 h-7 text-yellow-600 dark:text-yellow-400" />}
                label="Request"
                />

                <QuickActionButton
                icon={<Gift className="w-7 h-7 text-cyan-600 dark:text-cyan-400" />}
                label="Rewards"
                />

                <QuickActionButton
                icon={<BarChart3 className="w-7 h-7 text-orange-600 dark:text-orange-400" />}
                label="Reports"
                />
            </div>
        </div>
    );
}