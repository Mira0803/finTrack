import TransactionItem from "./TransactionItem";
import { userTransactions } from "../data/userTransactions";

export default function UsersTransaction() {
  return (
    <div className="bg-white dark:bg-slate-900 
    rounded-2xl shadow-sm dark:shadow-slate-900/40
    border border-transparent dark:border-slate-800
    p-4 sm:p-6 mx-4 sm:mx-6 transition-colors duration-300">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white">
          Recent Transactions
        </h2>

        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition cursor-pointer">
          View All
        </button>
      </div>

      {/* List */}
      <div className="space-y-4">
        {userTransactions.map((transaction) => (
          <TransactionItem key={transaction.id} {...transaction} />
        ))}
      </div>
    </div>
  );
}