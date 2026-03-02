import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { revenueData } from "../data/revenueData";
  
export default function RevenueChart() {

  const { darkMode } = useContext(ThemeContext);
  const gridColor = darkMode ? "#334155" : "#e2e8f0";
  const axisColor = darkMode ? "#94a3b8" : "#64748b";
  const tooltipBg = darkMode ? "#0f172a" : "#ffffff";
  const tooltipBorder = darkMode ? "#334155" : "#e2e8f0";

  return (
    <div className="bg-white dark:bg-slate-900
                    rounded-xl p-6 
                    border border-slate-200 dark:border-slate-700
                    transition-colors duration-300">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Revenue Growth
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monthly revenue over the past year
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />

          <XAxis
            dataKey="month"
            stroke={axisColor}
            tick={{ fontSize: 12, fill: axisColor }}
          />

          <YAxis
            stroke={axisColor}
            tick={{ fontSize: 12, fill: axisColor }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />

          <Tooltip
            formatter={(value) => [
              `$${value.toLocaleString()}`,
              "Revenue",
            ]}
            contentStyle={{
              backgroundColor: tooltipBg,
              border: `1px solid ${tooltipBorder}`,
              borderRadius: "8px",
              color: darkMode ? "#f1f5f9" : "#0f172a",
            }}
          />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="url(#colorGradient)"
            strokeWidth={3}
            dot={{ fill: "#3b82f6", r: 4 }}
            activeDot={{ r: 6 }}
          />

          <defs>
            <linearGradient
              id="colorGradient"
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
