import { useState } from "react";
import { DollarSign, ArrowLeftRight, Users, Clock } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import TransactionVolumeChart from "../components/TransactionVolumeChart";
import TransactionStatusChart from "../components/TransactionStatusChart";
import TransactionsTable from "../components/TransactionsTable";
import * as Motion from "framer-motion";


export default function AdminDashboard() {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <Motion.motion.div 
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 1}}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        
        className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 
        dark:text-slate-100 overflow-hidden transition-colors duration-300"
      >
        
        {/* Sidebar */}
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

        {/* Main Content */}
        <div className="flex-1 lg:ml-64 min-w-0">
          
          {/* Header */}
          <Navbar setIsOpen={setIsOpen} />

          {/* Dashboard Content */}
          <main className="p-4 sm:p-6 lg:p-8">
            
            {/* Summary Stats */}
            <Motion.motion.section 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                    staggerChildren: 0.12
                    }
                  }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-8"
              >
              <StatCard
                title="Total Revenue"
                value="$892,450"
                change="+12.5%"
                changeType="positive"
                icon={DollarSign}
                iconColor="text-green-600"
                iconBg="bg-green-100"
              />
              <StatCard
                title="Total Transactions"
                value="24,567"
                change="+8.2%"
                changeType="positive"
                icon={ArrowLeftRight}
                iconColor="text-blue-600"
                iconBg="bg-blue-100"
              />
              <StatCard
                title="Active Users"
                value="12,847"
                change="+15.3%"
                changeType="positive"
                icon={Users}
                iconColor="text-purple-600"
                iconBg="bg-purple-100"
              />
              <StatCard
                title="Pending Payments"
                value="189"
                change="-4.1%"
                changeType="negative"
                icon={Clock}
                iconColor="text-orange-600"
                iconBg="bg-orange-100"
              />
            </Motion.motion.section>

            {/* Charts */}
            <Motion.motion.section
              initial={{ opacity: 0 }}
              animate={{ opacity: 1}}
              transition={{ delay:0.5, duration: 0.5 }}
              className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 mb-8 min-w-0"
            >
              
              <div className="xl:col-span-2 min-w-0">
                <RevenueChart />
              </div>

              <div className="min-w-0">
                <TransactionVolumeChart />
              </div>
              
              <div className="min-w-0">
                <TransactionStatusChart />
              </div>

            </Motion.motion.section>

            {/* Transactions */}
            <Motion.motion.section 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1}}
              transition={{ delay:0.8, duration: 0.5 }}
              className="min-w-0">
              <TransactionsTable />
            </Motion.motion.section>

          </main>
        </div>
      </Motion.motion.div>
  );
}
