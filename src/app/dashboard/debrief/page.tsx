"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Moon,
  Star,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import LifeBalanceRing from "@/components/LifeBalanceRing";
import { getWeekBalance, getTomorrowEvents } from "@/lib/demo-data";

const categoryColor: Record<string, string> = {
  work: "#3B82F6",
  home: "#22C55E",
  personal: "#F59E0B",
};

export default function DebriefPage() {
  const [name, setName] = useState("Josh");
  const balance = getWeekBalance();
  const tomorrow = getTomorrowEvents();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("command_user");
      if (stored) {
        const user = JSON.parse(stored);
        if (user.name) setName(user.name);
      }
    } catch {}
  }, []);

  const accomplished = [
    { title: "Mike Green call — closing on track for Thursday", category: "work" },
    { title: "Sent follow-up to Sarah Chen with property comparisons", category: "work" },
    { title: "Marketing review — approved new listing campaign", category: "work" },
    { title: "Made it to Jake's baseball game on time", category: "home" },
    { title: "Family dinner together", category: "home" },
  ];

  const movedForward = [
    { title: "TechCorp consulting proposal", progress: 75, note: "Draft complete, needs final review" },
    { title: "Q1 marketing spend report", progress: 30, note: "Started data gathering" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm"
      >
        <ArrowLeft size={16} />
        Dashboard
      </Link>

      <div className="flex items-center gap-3">
        <Moon size={24} className="text-primary" />
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Evening Debrief</h1>
          <p className="text-text-secondary text-sm">
            {format(new Date(), "EEEE, MMMM d, yyyy")}
          </p>
        </div>
      </div>

      {/* Narrative */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-6 sm:p-8"
      >
        <p className="font-serif text-lg leading-relaxed text-text-secondary italic">
          Nice work today, {name}. You handled the Mike Green call, knocked out the marketing review,
          and still made it to Jake&apos;s game with time to spare. The TechCorp proposal is at 75%
          — tomorrow&apos;s writing block should get it across the finish line. Your balance is close
          to target, just slightly heavy on work. One suggestion: protect Friday afternoon.
        </p>
      </motion.div>

      {/* Accomplished */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Check size={18} className="text-success" />
          What You Accomplished
        </h2>
        <div className="space-y-2">
          {accomplished.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="glass-card rounded-xl p-4 flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                <Check size={12} className="text-success" />
              </div>
              <span className="text-sm flex-1">{item.title}</span>
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: categoryColor[item.category] }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Moved Forward */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-secondary" />
          What Moved Forward
        </h2>
        <div className="space-y-3">
          {movedForward.map((item, i) => (
            <div key={i} className="glass-card rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{item.title}</span>
                <span className="text-xs font-semibold tabular-nums text-primary">{item.progress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.progress}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.2 }}
                  className="h-full rounded-full bg-primary"
                />
              </div>
              <p className="text-xs text-text-secondary">{item.note}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tomorrow Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <ArrowRight size={18} className="text-warning" />
          Tomorrow&apos;s Preview
        </h2>
        <div className="glass-card rounded-xl divide-y divide-surface-border">
          {tomorrow.map((event) => {
            const start = new Date(event.startTime);
            return (
              <div key={event.id} className="p-4 flex items-center gap-3">
                <div
                  className="w-1 h-8 rounded-full flex-shrink-0"
                  style={{ backgroundColor: categoryColor[event.category] }}
                />
                <span className="text-sm tabular-nums text-text-secondary w-16 flex-shrink-0">
                  {format(start, "h:mm a")}
                </span>
                <span className="text-sm font-medium">{event.title}</span>
              </div>
            );
          })}
        </div>
        <div className="glass-card rounded-xl p-4 mt-3 border-warning/20">
          <p className="text-sm text-text-secondary">
            You have a 90-minute gap after lunch — perfect for deep work on the proposal.
          </p>
        </div>
      </motion.div>

      {/* Daily Win */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-primary/10 border border-primary/20 rounded-2xl p-6 text-center"
      >
        <Star size={28} className="text-primary mx-auto mb-3" />
        <h3 className="font-bold text-lg mb-2">Your Daily Win</h3>
        <p className="font-serif text-lg italic text-text-secondary leading-relaxed">
          You made it to Jake&apos;s game AND moved the TechCorp proposal to 75%.
          <br />
          That&apos;s a good day, {name}.
        </p>
      </motion.div>

      {/* Weekly Balance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-6 text-center"
      >
        <h3 className="font-bold mb-4">Weekly Life Balance</h3>
        <LifeBalanceRing
          work={balance.work}
          home={balance.home}
          personal={balance.personal}
          size={180}
          strokeWidth={12}
        />
        <p className="text-sm text-text-secondary mt-4">
          Your balance this week: Work {balance.work}%, Home {balance.home}%, Personal{" "}
          {balance.personal}%. Protect Friday afternoon to bring work closer to your 50% target.
        </p>
      </motion.div>

      {/* Sign-off */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center py-8"
      >
        <p className="text-text-secondary text-sm mb-6">
          Tomorrow&apos;s briefing arrives at 7 AM. Rest well.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex px-6 py-2.5 rounded-lg bg-surface border border-surface-border text-sm font-medium hover:border-primary/30 transition-all"
        >
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
