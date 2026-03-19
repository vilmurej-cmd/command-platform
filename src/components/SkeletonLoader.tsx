"use client";

import { motion } from "framer-motion";

interface SkeletonLoaderProps {
  lines?: number;
  className?: string;
}

export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`glass-card rounded-xl p-6 space-y-3 ${className}`}>
      <SkeletonLine width="40%" />
      <SkeletonLine width="90%" />
      <SkeletonLine width="70%" />
    </div>
  );
}

export function SkeletonLine({ width = "100%" }: { width?: string }) {
  return (
    <motion.div
      className="h-3 rounded-full bg-surface-border/50"
      style={{ width }}
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
  );
}

export default function SkeletonLoader({ lines = 3, className = "" }: SkeletonLoaderProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonLine key={i} width={`${80 - i * 15}%`} />
      ))}
    </div>
  );
}
