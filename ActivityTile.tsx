"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface ActivityData {
  day: string;
  hours: number;
}

export const ActivityTile: React.FC = () => {
  const activityData: ActivityData[] = [
    { day: "Mon", hours: 3 },
    { day: "Tue", hours: 5 },
    { day: "Wed", hours: 2 },
    { day: "Thu", hours: 4 },
    { day: "Fri", hours: 6 },
    { day: "Sat", hours: 4 },
    { day: "Sun", hours: 3 },
  ];

  const maxHours = Math.max(...activityData.map((d) => d.hours));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="relative overflow-hidden rounded-xl p-8 bg-gradient-to-br from-accent-purple/10 via-dark-800 to-dark-900 border border-dark-700 backdrop-blur-md"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">Weekly Activity</h2>
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-green-500/20 border border-green-500/30">
          <TrendingUp size={16} className="text-green-500" />
          <span className="text-sm font-semibold text-green-500">+27%</span>
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end justify-between h-40 gap-3">
        {activityData.map((data, index) => (
          <motion.div
            key={data.day}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: `${(data.hours / maxHours) * 100}%`, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 + index * 0.05 }}
            className="flex-1 group relative"
          >
            <div className="w-full h-full bg-gradient-to-t from-accent-purple to-accent-blue rounded-t-lg hover:from-accent-purple/80 hover:to-accent-blue/80 transition-all duration-300 cursor-pointer relative group">
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-dark-800 border border-dark-700 rounded px-2 py-1 text-xs whitespace-nowrap pointer-events-none">
                <span className="text-accent-purple font-semibold">
                  {data.hours}h
                </span>
              </div>
            </div>
            <div className="text-center mt-2 text-sm font-medium text-dark-300 group-hover:text-white transition-colors">
              {data.day}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-dark-700"
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-accent-purple">27h</div>
          <div className="text-xs text-dark-400 mt-1">Total Hours</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-accent-blue">6</div>
          <div className="text-xs text-dark-400 mt-1">Days Active</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-accent-pink">3.9h</div>
          <div className="text-xs text-dark-400 mt-1">Avg Per Day</div>
        </div>
      </motion.div>
    </motion.div>
  );
};
