"use client";

import { motion } from "framer-motion";

interface CommandLogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export default function CommandLogo({
  size = 40,
  animated = true,
  className = "",
}: CommandLogoProps) {
  return (
    <motion.div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      whileHover={animated ? { scale: 1.05, rotate: 5 } : undefined}
      whileTap={animated ? { scale: 0.95 } : undefined}
    >
      {/* Outer glow ring */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{
          background: "conic-gradient(from 0deg, #3B82F6, #22C55E, #F59E0B, #3B82F6)",
          opacity: 0.3,
          filter: "blur(4px)",
        }}
        animate={animated ? { rotate: 360 } : undefined}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      {/* Base */}
      <div className="relative w-full h-full rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 overflow-hidden">
        {/* Subtle inner gradient */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: "radial-gradient(circle at 30% 30%, #F59E0B 0%, transparent 60%)",
          }}
        />
        <span className="relative text-primary font-bold" style={{ fontSize: size * 0.4 }}>
          C
        </span>
      </div>
    </motion.div>
  );
}
