import UserDashboardHeader from "../components/UserDashboardHeader";
import BalanceCard from "../components/BalanceCard";
import QuickActions from "../components/QuickActions";
import UsersTransaction from "../components/UsersTransaction";
import FootHeader from "../components/FootHeader"
import * as Motion  from "framer-motion";

export default function UserDashboard() {
    return (
        <Motion.motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1}}
            transition={{ duration: 0.3, ease: "easeInOut" }}

            className="min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 
            dark:from-slate-900 dark:via-slate-950 dark:to-black transition-colors duration-500"
        >
            <div className="max-w-md mx-auto bg-gray-50 dark:bg-slate-950 min-h-screen pb-8 transition-colors duration-300">
                
                <UserDashboardHeader username="Sarah" />

                <BalanceCard
                balance={5847.32}
                label="Current Balance"
                subtitle="Updated this month"
                />

                <QuickActions />

                <UsersTransaction />
                
                <FootHeader />
            </div>
        </Motion.motion.div>
    );
}