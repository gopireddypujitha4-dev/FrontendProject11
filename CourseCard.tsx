"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

interface CourseCardProps {
  title: string;
  progress: number;
  iconName: string;
  index: number;
}

const getIconComponent = (iconName: string) => {
  const iconMap: Record<string, any> = {
    Code: Icons.Code,
    BookOpen: Icons.BookOpen,
    Database: Icons.Database,
    Laptop: Icons.Laptop,
    Brain: Icons.Brain,
    Zap: Icons.Zap,
    Target: Icons.Target,
    Award: Icons.Award,
  };

  return iconMap[iconName] || Icons.BookOpen;
};

export const CourseCard: React.FC<CourseCardProps> = ({
  title,
  progress,
  iconName,
  index,
}) => {
  const IconComponent = getIconComponent(iconName);

  const gradients = [
    "from-accent-purple/20 to-accent-blue/20",
    "from-accent-blue/20 to-accent-pink/20",
    "from-accent-pink/20 to-accent-purple/20",
    "from-accent-purple/20 to-accent-pink/20",
  ];

  const borderColors = [
    "border-accent-purple/30",
    "border-accent-blue/30",
    "border-accent-pink/30",
    "border-accent-purple/30",
  ];

  const accentColors = [
    "accent-purple",
    "accent-blue",
    "accent-pink",
    "accent-purple",
  ];

  const gradient = gradients[index % gradients.length];
  const borderColor = borderColors[index % borderColors.length];
  const accentColor = accentColors[index % accentColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden rounded-xl p-6 bg-gradient-to-br ${gradient} border ${borderColor} backdrop-blur-md hover:shadow-lg transition-shadow duration-300`}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-lg bg-${accentColor}/20 flex items-center justify-center mb-4`}
      >
        <IconComponent size={24} className={`text-${accentColor}`} />
      </div>

      {/* Title */}
      <h3 className="font-semibold text-white mb-4 line-clamp-2">{title}</h3>

      {/* Progress Section */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="text-dark-300">Progress</span>
          <span className={`font-bold text-${accentColor}`}>{progress}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-dark-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
            className={`h-full bg-gradient-to-r from-${accentColor} to-${accentColor}/50 rounded-full`}
          />
        </div>
      </div>
    </motion.div>
  );
};
