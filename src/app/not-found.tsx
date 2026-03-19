"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 border border-primary/20">
          <span className="text-4xl font-bold text-primary">?</span>
        </div>
        <h1 className="text-3xl font-bold mb-3">Page not found</h1>
        <p className="text-text-secondary mb-8">
          Even your Chief of Staff couldn&apos;t find this one. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-lg bg-primary text-black font-semibold text-sm hover:bg-primary/90 transition-all flex items-center gap-2"
          >
            <Home size={16} />
            Go Home
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-2.5 rounded-lg border border-surface-border text-sm font-medium hover:border-primary/30 transition-all flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
