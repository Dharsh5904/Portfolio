import React from 'react';
import { motion } from 'motion/react';
import { SkillIcon } from './SkillIcon';

interface CircularProgressProps {
  key?: React.Key | null | undefined;
  percentage: number;
  label: string;
  iconName: string;
}

export function CircularProgress({ percentage, label, iconName }: CircularProgressProps): React.ReactElement {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-5 rounded-2xl glass-panel gradient-border-card glass-panel-hover text-center relative group select-none">
      {/* Glow highlight on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 pointer-events-none" />
      
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Background glow behind circle */}
        <div className="absolute inset-2 rounded-full bg-accent/5 opacity-40 blur-md group-hover:bg-accent/10 transition-colors duration-300" />
        
        {/* SVG Progress Circle */}
        <svg className="w-full h-full transform -rotate-90">
          {/* Base outer circle track */}
          <circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-slate-900"
            strokeWidth="5"
            fill="transparent"
          />
          {/* Active progress track */}
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-accent group-hover:stroke-primary transition-colors duration-500"
            strokeWidth="5"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        
        {/* Absolute Centered Content */}
        <div className="absolute flex flex-col items-center justify-center">
          <SkillIcon name={iconName} className="w-5 h-5 text-accent/80 group-hover:text-accent group-hover:scale-110 transition-all duration-300" />
          <span className="text-[11px] font-mono font-semibold text-slate-300 mt-0.5">{percentage}%</span>
        </div>
      </div>
      
      {/* Title */}
      <h4 className="text-xs font-mono font-medium tracking-tight text-slate-300 mt-4 group-hover:text-white transition-colors duration-300">
        {label}
      </h4>
    </div>
  );
}
