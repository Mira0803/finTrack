import { useContext } from "react";
import { ThemeContext } from "../components/ThemeContext";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

import { transactionStatusData } from "../data/transactionStatusChart";

export default function TransactionStatusChart() {
  const { darkMode } = useContext(ThemeContext);

  const tooltipBg = darkMode ? "#0f172a" : "#ffffff";
  const tooltipBorder = darkMode ? "#334155" : "#e2e8f0";
  const legendText = darkMode ? "text-slate-300" : "text-slate-700";

  return (
    <div className="bg-white dark:bg-slate-900 
                    border border-slate-200 dark:border-slate-700 
                    rounded-xl p-6 
                    transition-colors duration-300">

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Transaction Status
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Status distribution this month
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={transactionStatusData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {transactionStatusData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [value, "Transactions"]}
            contentStyle={{
              backgroundColor: tooltipBg,
              border: `1px solid ${tooltipBorder}`,
              borderRadius: "8px",
            }}
            itemStyle={{
              color: darkMode ? "#f1f5f9" : "#0f172a",
            }}
            labelStyle={{
              color: darkMode ? "#cbd5e1" : "#334155",
            }}
          />

          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value, entry) => (
              <span className={`text-sm ${legendText}`}>
                {value}:{" "}
                <span className="font-semibold">
                  {entry.payload.value}
                </span>
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
