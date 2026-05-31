"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export const HeroTile: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden rounded-xl p-8 lg:p-12 bg-gradient-to-br from-accent-purple/20 via-accent-blue/10 to-dark-900 border border-accent-purple/20 backdrop-blur-md"
    >
      {/* Animated Background Glow */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent-purple/30 rounded-full blur-3xl animate-glow" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-accent-blue/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl lg:text-4xl font-bold mb-6 text-white"
        >
          Welcome Back, Pujitha 👋
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 text-xl text-accent-purple font-semibold"
        >
          <Flame size={28} className="text-red-500 animate-pulse" />
          <span>Learning Streak: 15 Days</span>
        </motion.div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <div className="px-4 py-2 bg-accent-purple/20 border border-accent-purple/30 rounded-lg text-sm font-medium text-accent-purple">
            🎯 3 Courses in Progress
          </div>
          <div className="px-4 py-2 bg-accent-blue/20 border border-accent-blue/30 rounded-lg text-sm font-medium text-accent-blue">
            ⭐ 92 Points Earned
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
