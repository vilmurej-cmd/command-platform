"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface LifeBalanceRingProps {
  work: number;
  home: number;
  personal: number;
  size?: number;
  strokeWidth?: number;
  showLabels?: boolean;
  showCenter?: boolean;
  className?: string;
  animated?: boolean;
}

export default function LifeBalanceRing({
  work,
  home,
  personal,
  size = 200,
  strokeWidth = 12,
  showLabels = true,
  showCenter = true,
  className = "",
  animated = true,
}: LifeBalanceRingProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const total = work + home + personal;
  const workPct = total > 0 ? work / total : 0.33;
  const homePct = total > 0 ? home / total : 0.33;
  const personalPct = total > 0 ? personal / total : 0.34;

  const workLen = circumference * workPct;
  const homeLen = circumference * homePct;
  const personalLen = circumference * personalPct;

  const gap = 4;
  const workOffset = 0;
  const homeOffset = workLen + gap;
  const personalOffset = workLen + homeLen + gap * 2;

  const segments = [
    { len: workLen - gap, offset: workOffset, color: "#3B82F6", label: "Work", pct: Math.round(workPct * 100) },
    { len: homeLen - gap, offset: homeOffset, color: "#22C55E", label: "Home", pct: Math.round(homePct * 100) },
    { len: personalLen - gap, offset: personalOffset, color: "#F59E0B", label: "Personal", pct: Math.round(personalPct * 100) },
  ];

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          {/* Background ring */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#1E293B"
            strokeWidth={strokeWidth}
          />
          {/* Segments */}
          {mounted &&
            segments.map((seg, i) => (
              <motion.circle
                key={seg.label}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={`${seg.len} ${circumference - seg.len}`}
                strokeDashoffset={-seg.offset}
                initial={animated ? { strokeDasharray: `0 ${circumference}` } : undefined}
                animate={{ strokeDasharray: `${seg.len} ${circumference - seg.len}` }}
                transition={{ duration: 1, delay: i * 0.2, ease: "easeOut" }}
              />
            ))}
        </svg>
        {/* Glow effect */}
        <div
          className="absolute inset-0 rounded-full opacity-20 blur-xl"
          style={{
            background: `conic-gradient(#3B82F6 0% ${workPct * 100}%, #22C55E ${workPct * 100}% ${(workPct + homePct) * 100}%, #F59E0B ${(workPct + homePct) * 100}% 100%)`,
          }}
        />
        {showCenter && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-text-secondary font-medium uppercase tracking-wider">Balance</span>
            <span className="text-2xl font-bold text-text-primary tabular-nums">
              {Math.round((1 - Math.abs(workPct - 0.5) - Math.abs(homePct - 0.3) - Math.abs(personalPct - 0.2)) * 100)}
            </span>
          </div>
        )}
      </div>
      {showLabels && (
        <div className="flex gap-6">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
              <span className="text-sm text-text-secondary">
                {seg.label} <span className="font-semibold text-text-primary tabular-nums">{seg.pct}%</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
