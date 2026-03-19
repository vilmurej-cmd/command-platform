"use client";

import { motion } from "framer-motion";
import { format, subDays } from "date-fns";
import { TrendingUp, TrendingDown } from "lucide-react";
import LifeBalanceRing from "@/components/LifeBalanceRing";
import { demoBalanceScores, demoContacts, demoTasks, demoInteractions } from "@/lib/demo-data";

const categoryColor: Record<string, string> = {
  work: "#3B82F6",
  home: "#22C55E",
  personal: "#F59E0B",
};

export default function AnalyticsPage() {
  const balance = demoBalanceScores;
  const avgWork = Math.round(balance.reduce((a, b) => a + b.workPct, 0) / balance.length);
  const avgHome = Math.round(balance.reduce((a, b) => a + b.homePct, 0) / balance.length);
  const avgPersonal = Math.round(balance.reduce((a, b) => a + b.personalPct, 0) / balance.length);

  // Task stats
  const totalTasks = demoTasks.length;
  const completedTasks = demoTasks.filter((t) => t.isCompleted).length;
  const urgentTasks = demoTasks.filter((t) => t.urgency >= 4 && !t.isCompleted).length;

  // Category breakdown for tasks
  const taskCategories = { work: 0, home: 0, personal: 0 };
  demoTasks.forEach((t) => {
    taskCategories[t.category as keyof typeof taskCategories]++;
  });

  // Interaction stats
  const totalInteractions = demoInteractions.length;
  const pendingFollowUps = demoInteractions.filter((i) => i.followUp).length;

  // Energy heatmap data (simplified)
  const energyData = Array.from({ length: 7 }, (_, day) =>
    Array.from({ length: 12 }, (_, hour) => {
      const h = hour + 6; // 6am to 6pm
      // Morning peak pattern
      if (h >= 8 && h <= 11) return 0.7 + Math.random() * 0.3;
      if (h >= 14 && h <= 16) return 0.4 + Math.random() * 0.3;
      return 0.1 + Math.random() * 0.3;
    })
  );

  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = Array.from({ length: 12 }, (_, i) => `${i + 6}:00`);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold">Analytics</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Open Tasks", value: totalTasks - completedTasks, color: "#3B82F6" },
          { label: "Urgent", value: urgentTasks, color: "#EF4444" },
          { label: "Interactions", value: totalInteractions, color: "#22C55E" },
          { label: "Follow-ups", value: pendingFollowUps, color: "#F59E0B" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-xl p-4"
          >
            <p className="text-xs text-text-secondary mb-1">{stat.label}</p>
            <p className="text-2xl font-bold tabular-nums" style={{ color: stat.color }}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Balance trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="font-bold text-lg mb-4">Life Balance Trend (7 Days)</h2>
        <div className="flex items-end gap-1 h-48 mb-4">
          {balance.map((day, i) => {
            const date = new Date(day.date);
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                {/* Stacked bar */}
                <div className="w-full flex flex-col gap-0.5" style={{ height: "80%" }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${day.personalPct}%` }}
                    transition={{ duration: 0.6, delay: i * 0.05 }}
                    className="rounded-t-sm"
                    style={{ backgroundColor: categoryColor.personal }}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${day.homePct}%` }}
                    transition={{ duration: 0.6, delay: i * 0.05 + 0.1 }}
                    style={{ backgroundColor: categoryColor.home }}
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${day.workPct}%` }}
                    transition={{ duration: 0.6, delay: i * 0.05 + 0.2 }}
                    className="rounded-b-sm"
                    style={{ backgroundColor: categoryColor.work }}
                  />
                </div>
                <span className="text-[10px] text-text-secondary tabular-nums">
                  {format(date, "EEE")}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6">
          {[
            { label: "Work", color: categoryColor.work, pct: avgWork, target: 50 },
            { label: "Home", color: categoryColor.home, pct: avgHome, target: 30 },
            { label: "Personal", color: categoryColor.personal, pct: avgPersonal, target: 20 },
          ].map((cat) => (
            <div key={cat.label} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
              <span className="text-sm text-text-secondary">
                {cat.label}{" "}
                <span className="font-semibold text-text-primary tabular-nums">{cat.pct}%</span>
                <span className="text-xs ml-1">
                  {cat.pct > cat.target ? (
                    <span className="text-danger">(+{cat.pct - cat.target}%)</span>
                  ) : cat.pct < cat.target ? (
                    <span className="text-warning">(-{cat.target - cat.pct}%)</span>
                  ) : (
                    <span className="text-success">(on target)</span>
                  )}
                </span>
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6"
        >
          <h2 className="font-bold text-lg mb-4">Task Distribution</h2>
          <div className="flex justify-center mb-6">
            <LifeBalanceRing
              work={taskCategories.work}
              home={taskCategories.home}
              personal={taskCategories.personal}
              size={160}
              strokeWidth={14}
              showCenter={false}
            />
          </div>
          <div className="space-y-2">
            {Object.entries(taskCategories).map(([cat, count]) => (
              <div key={cat} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: categoryColor[cat] }}
                  />
                  <span className="text-sm capitalize">{cat}</span>
                </div>
                <span className="text-sm font-semibold tabular-nums">{count} tasks</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Relationship Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card rounded-2xl p-6"
        >
          <h2 className="font-bold text-lg mb-4">Relationship Radar</h2>
          <div className="space-y-3">
            {demoContacts
              .filter((c) => c.importance >= 4)
              .sort((a, b) => {
                const aDays = Math.round((Date.now() - new Date(a.lastContactedAt).getTime()) / 86400000);
                const bDays = Math.round((Date.now() - new Date(b.lastContactedAt).getTime()) / 86400000);
                return bDays / b.contactFrequency - aDays / a.contactFrequency;
              })
              .slice(0, 6)
              .map((contact) => {
                const daysSince = Math.round(
                  (Date.now() - new Date(contact.lastContactedAt).getTime()) / 86400000
                );
                const ratio = daysSince / contact.contactFrequency;
                const isOverdue = ratio > 1;
                const isWarning = ratio > 0.7;

                return (
                  <div key={contact.id} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        backgroundColor: `${categoryColor[contact.category]}20`,
                        color: categoryColor[contact.category],
                      }}
                    >
                      {contact.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{contact.name}</p>
                      <div className="w-full h-1.5 rounded-full bg-surface mt-1 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${Math.min(ratio * 100, 100)}%`,
                            backgroundColor: isOverdue ? "#EF4444" : isWarning ? "#F59E0B" : "#22C55E",
                          }}
                        />
                      </div>
                    </div>
                    <span className={`text-xs font-medium tabular-nums ${isOverdue ? "text-danger" : "text-text-secondary"}`}>
                      {daysSince}d ago
                    </span>
                  </div>
                );
              })}
          </div>
        </motion.div>
      </div>

      {/* Energy Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="font-bold text-lg mb-4">Energy Patterns</h2>
        <p className="text-sm text-text-secondary mb-4">
          Your most productive hours based on task completion and interaction quality.
        </p>
        <div className="overflow-x-auto">
          <div className="min-w-[500px]">
            {/* Hour labels */}
            <div className="flex gap-1 mb-1 ml-10">
              {hours.filter((_, i) => i % 2 === 0).map((h) => (
                <span key={h} className="text-[10px] text-text-secondary/60 w-[calc((100%-40px)/6)] text-center">
                  {h}
                </span>
              ))}
            </div>
            {/* Grid */}
            {energyData.map((day, dayIdx) => (
              <div key={dayIdx} className="flex items-center gap-1 mb-1">
                <span className="text-[10px] text-text-secondary w-8 text-right">{dayNames[dayIdx]}</span>
                <div className="flex gap-0.5 flex-1">
                  {day.map((energy, hourIdx) => (
                    <div
                      key={hourIdx}
                      className="flex-1 h-5 rounded-sm transition-colors"
                      style={{
                        backgroundColor: `rgba(245, 158, 11, ${energy})`,
                      }}
                      title={`${dayNames[dayIdx]} ${hours[hourIdx]}: ${Math.round(energy * 100)}% energy`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 justify-end">
          <span className="text-[10px] text-text-secondary">Low</span>
          <div className="flex gap-0.5">
            {[0.1, 0.3, 0.5, 0.7, 0.9].map((v) => (
              <div
                key={v}
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: `rgba(245, 158, 11, ${v})` }}
              />
            ))}
          </div>
          <span className="text-[10px] text-text-secondary">High</span>
        </div>
      </motion.div>

      {/* Weekly Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="font-bold text-lg mb-4">Weekly Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-text-secondary mb-1">Meetings Attended</p>
            <p className="text-xl font-bold tabular-nums">14</p>
            <div className="flex items-center gap-1 mt-0.5">
              <TrendingDown size={12} className="text-success" />
              <span className="text-xs text-success">-2 vs last week</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">Tasks Completed</p>
            <p className="text-xl font-bold tabular-nums">8</p>
            <div className="flex items-center gap-1 mt-0.5">
              <TrendingUp size={12} className="text-success" />
              <span className="text-xs text-success">+3 vs last week</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">Sacred Events Protected</p>
            <p className="text-xl font-bold tabular-nums text-success">5/5</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-xs text-success">100% protected</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">Avg Intensity</p>
            <p className="text-xl font-bold tabular-nums text-warning">5.8</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">Deep Work Hours</p>
            <p className="text-xl font-bold tabular-nums">6.5h</p>
          </div>
          <div>
            <p className="text-xs text-text-secondary mb-1">Balance Score</p>
            <p className="text-xl font-bold tabular-nums text-primary">78</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
