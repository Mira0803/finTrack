export default function TransactionItem({
  icon: Icon,
  name,
  date,
  amount,
  status = "completed",
  categoryColor = "bg-blue-100",
}) {
  const isNegative = amount < 0;

  return (
    <div className="flex items-center gap-4 p-4 
    bg-white dark:bg-slate-900 
    rounded-2xl mb-3 
    shadow-sm hover:shadow-md 
    dark:shadow-slate-900/40
    border border-transparent dark:border-slate-800
    transition">

      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl ${categoryColor} 
        dark:bg-slate-800 
        flex items-center justify-center`}
      >
        {Icon && (
          <Icon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="font-semibold text-gray-800 dark:text-white">
          {name}
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
          {date}

          {status === "pending" && (
            <span className="text-xs 
            bg-yellow-100 text-yellow-700 
            dark:bg-yellow-900/40 dark:text-yellow-400 
            px-2 py-0.5 rounded-full">
              Pending
            </span>
          )}
        </div>
      </div>

      {/* Amount */}
      <div
        className={`font-bold ${
          isNegative
            ? "text-gray-800 dark:text-gray-200"
            : "text-green-600 dark:text-green-400"
        }`}
      >
        {isNegative ? "-" : "+"}$
        {Math.abs(amount).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </div>
    </div>
  );
}