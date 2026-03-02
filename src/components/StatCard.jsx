export default function StatCard({
  title,
  value,
  change,
  changeType,
  icon,
  iconColor,
  iconBg,
}) {
  const changeColor =
    changeType === "positive"
      ? "text-green-600"
      : changeType === "negative"
      ? "text-red-600"
      : "text-slate-600";

  const Icon = icon;

  return (
      <div className="bg-white dark:bg-slate-900 
                      border border-slate-200 dark:border-slate-700 
                      rounded-xl p-6 
                      hover:shadow-lg dark:hover:shadow-slate-900/40 
                      transition-all duration-300">

        <div className="flex items-start justify-between">
          
          <div className="flex-1">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
              {title}
            </p>

            <h3 className="text-3xl font-semibold text-slate-900 dark:text-white mb-2">
              {value}
            </h3>

            <p className={`text-sm ${changeColor} flex items-center gap-1`}>
              <span>{change}</span>
              <span className="text-slate-500 dark:text-slate-400">
                vs last month
              </span>
            </p>
          </div>

          <div className={`${iconBg} ${iconColor} p-3 rounded-lg`}>
            <Icon className="w-6 h-6" />
          </div>
          
        </div>
      </div>
);
}
