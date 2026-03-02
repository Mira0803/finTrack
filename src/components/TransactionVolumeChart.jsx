import { useContext } from "react";
import { ThemeContext } from "../components/ThemeContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", volume: 234 },
  { day: "Tue", volume: 345 },
  { day: "Wed", volume: 289 },
  { day: "Thu", volume: 412 },
  { day: "Fri", volume: 378 },
  { day: "Sat", volume: 298 },
  { day: "Sun", volume: 256 },
];

export default function TransactionVolumeChart() {
  const { darkMode } = useContext(ThemeContext);

  const gridColor = darkMode ? "#334155" : "#e2e8f0";
  const axisColor = darkMode ? "#94a3b8" : "#64748b";
  const tooltipBg = darkMode ? "#0f172a" : "#ffffff";
  const tooltipBorder = darkMode ? "#334155" : "#e2e8f0";

  return (
    <div className="bg-white dark:bg-slate-900 
                    border border-slate-200 dark:border-slate-700 
                    rounded-2xl p-6 shadow-sm 
                    transition-colors duration-300">

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Transaction Volume
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Daily transactions this week
        </p>
      </div>

      {/* Chart Container */}
      <div className="w-full h-75 min-h-75">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>

            {/* Gradient */}
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={darkMode ? "#60a5fa" : "#3b82f6"}
                />
                <stop
                  offset="100%"
                  stopColor={darkMode ? "#a78bfa" : "#8b5cf6"}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke={gridColor}
            />

            <XAxis
              dataKey="day"
              stroke={axisColor}
              tick={{ fontSize: 12, fill: axisColor }}
            />

            <YAxis
              stroke={axisColor}
              tick={{ fontSize: 12, fill: axisColor }}
            />

            <Tooltip
              formatter={(value) => [
                value,
                "Transactions",
              ]}
              contentStyle={{
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: "8px",
                color: darkMode ? "#f1f5f9" : "#0f172a",
              }}
            />

            <Bar
              dataKey="volume"
              fill="url(#barGradient)"
              radius={[8, 8, 0, 0]}
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
