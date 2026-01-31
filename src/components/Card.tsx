import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  percentage: number;
  isUp: boolean;
}

const StatsCard = ({ title, value, percentage, isUp }: StatsCardProps) => {
  // กำหนดสีตามสถานะ Up/Down
  const statusColor = isUp ? "text-green-600" : "text-red-600";
  const strokeColor = isUp ? "#10b981" : "#ef4444";
  const gradientId = isUp ? "greenGrad" : "redGrad";

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex justify-between items-center w-full min-w-1 ">
      {/* ฝั่งซ้าย: ข้อมูล */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        <div>
          <p className="text-4xl font-bold text-gray-900 tracking-tight">
            {value}
          </p>
          <div className="flex items-center gap-1 mt-2">
            <span
              className={`${statusColor} flex items-center font-bold text-sm`}
            >
              {isUp ? (
                <TrendingUp size={16} className="mr-1" />
              ) : (
                <TrendingDown size={16} className="mr-1" />
              )}
              {percentage}%
            </span>
            <span className="text-sm text-gray-500 font-medium">
              vs last month
            </span>
          </div>
        </div>
      </div>

      {/* ฝั่งขวา: กราฟ SVG */}
      <div className="w-32 h-16">
        <svg
          viewBox="0 0 100 40"
          className="overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.15" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* พื้นที่สีฟุ้งใต้กราฟ */}
          <path
            d={
              isUp
                ? "M0 35 C 20 35, 40 5, 70 25 S 100 0, 100 0 L 100 40 L 0 40 Z"
                : "M0 5 C 20 5, 40 35, 70 15 S 100 40, 100 40 L 100 40 L 0 40 Z"
            }
            fill={`url(#${gradientId})`}
          />

          {/* เส้นกราฟหลัก */}
          <path
            d={
              isUp
                ? "M0 35 C 20 35, 40 5, 70 25 S 100 0, 100 0"
                : "M0 5 C 20 5, 40 35, 70 15 S 100 40, 100 40"
            }
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default StatsCard;
