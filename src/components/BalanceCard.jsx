import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function BalanceCard({

    balance,
    label = "Current Balance",
    subtitle = "Updated this month",
}) {

    const [showBalance, setShowBalance] = useState(false);

    const formattedBalance = Number(balance).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    });

    return (
        <div className="mx-4 sm:mx-6 mb-6 p-6 rounded-3xl 
                bg-linear-to-br from-blue-500 via-purple-500 to-purple-600 
                shadow-lg text-white"
        >

            {/* Top Section */}
            <div className="flex items-center justify-between mb-3">
                <div className="text-white/80 text-sm">{label}</div>

                <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-white/80 hover:text-white transition"
                    >
                    {showBalance ? (
                        <EyeOff className="w-5 h-5" />
                    ) : (
                        <Eye className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* Balance */}
            <div className="text-3xl sm:text-4xl font-bold mb-2 tracking-wide">
                {showBalance ? `$${formattedBalance}` : "••••••••"}
            </div>

            {/* Subtitle */}
            <div className="text-white/70 text-xs">
                {subtitle}
            </div>
        </div>
    );
}