"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  ArrowRight,
  Clock,
  MessageCircle,
  MoveVertical,
  Plus,
  Shield,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import LifeBalanceRing from "@/components/LifeBalanceRing";
import { getTodayEvents, getWeekBalance, demoTasks } from "@/lib/demo-data";

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const categoryColor: Record<string, string> = {
  work: "#3B82F6",
  home: "#22C55E",
  personal: "#F59E0B",
};

const intensityColor = (score: number) => {
  if (score <= 3) return "text-success bg-success/10";
  if (score <= 6) return "text-warning bg-warning/10";
  return "text-danger bg-danger/10";
};

export default function DashboardPage() {
  const [name, setName] = useState("Josh");
  const events = getTodayEvents();
  const balance = getWeekBalance();
  const pendingTasks = demoTasks.filter((t) => !t.isCompleted).slice(0, 4);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("command_user");
      if (stored) {
        const user = JSON.parse(stored);
        if (user.name) setName(user.name);
      }
    } catch {}
  }, []);

  const now = new Date();
  const currentHour = now.getHours();
  const currentMin = now.getMinutes();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            {greeting()}, {name}.
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            {format(now, "EEEE, MMMM d, yyyy")}
          </p>
        </div>
        <div className="hidden sm:block">
          <LifeBalanceRing
            work={balance.work}
            home={balance.home}
            personal={balance.personal}
            size={80}
            strokeWidth={6}
            showLabels={false}
            showCenter={false}
          />
        </div>
      </div>

      {/* Briefing Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 animate-shimmer pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${intensityColor(6)}`}>
              Intensity: 6/10
            </span>
            <Link
              href="/dashboard/briefing"
              className="text-xs text-primary hover:underline ml-auto"
            >
              Full Briefing →
            </Link>
          </div>

          <p className="text-text-secondary leading-relaxed font-serif text-base sm:text-lg italic mb-6">
            &ldquo;Today&apos;s a solid day. Your top priority is the{" "}
            <span className="text-primary font-medium not-italic">TechCorp proposal</span>. Mike
            Green call at 10 AM — he&apos;s ready to close. Jake&apos;s game at 5 PM is
            protected. The 2 PM marketing review can move if needed.&rdquo;
          </p>

          <div className="flex items-center gap-2 bg-primary/10 rounded-lg px-4 py-3">
            <Zap size={16} className="text-primary flex-shrink-0" />
            <span className="text-sm font-medium">
              #1 Priority: Close the consulting proposal for TechCorp
            </span>
          </div>

          {/* Sacred events */}
          <div className="mt-4 flex flex-wrap gap-2">
            {events
              .filter((e) => e.isSacred)
              .map((e) => (
                <div
                  key={e.id}
                  className="flex items-center gap-1.5 text-xs bg-success/10 text-success rounded-full px-3 py-1"
                >
                  <Shield size={12} />
                  {e.title}
                </div>
              ))}
          </div>
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">Today&apos;s Timeline</h2>
          <Link
            href="/dashboard/briefing"
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            View Full <ArrowRight size={14} />
          </Link>
        </div>

        <div className="space-y-2 relative">
          {events.map((event, i) => {
            const start = new Date(event.startTime);
            const eventHour = start.getHours();
            const eventMin = start.getMinutes();
            const isPast = eventHour < currentHour || (eventHour === currentHour && eventMin < currentMin);
            const isCurrent = eventHour === currentHour;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={`glass-card rounded-xl p-4 flex items-center gap-4 transition-all hover:border-primary/20 ${
                  isPast ? "opacity-60" : ""
                } ${isCurrent ? "ring-1 ring-primary/30" : ""}`}
              >
                {/* Category bar */}
                <div
                  className="w-1 h-12 rounded-full flex-shrink-0"
                  style={{ backgroundColor: categoryColor[event.category] }}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold tabular-nums text-text-secondary">
                      {format(start, "h:mm a")}
                    </span>
                    {event.isSacred && (
                      <Shield size={12} className="text-success" />
                    )}
                    {event.isFlexible && (
                      <MoveVertical size={12} className="text-text-secondary/50" />
                    )}
                  </div>
                  <p className="font-medium text-sm truncate">{event.title}</p>
                  {event.location && (
                    <p className="text-xs text-text-secondary truncate">{event.location}</p>
                  )}
                </div>

                {event.attendees.length > 0 && (
                  <button className="text-xs text-primary bg-primary/10 rounded-lg px-2.5 py-1 hover:bg-primary/20 transition-colors flex-shrink-0">
                    Context
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="font-bold text-lg mb-4">Open Tasks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pendingTasks.map((task) => (
            <div key={task.id} className="glass-card rounded-xl p-4 flex items-start gap-3">
              <div
                className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                style={{ backgroundColor: categoryColor[task.category] }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{task.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Clock size={11} className="text-text-secondary" />
                  <span className="text-xs text-text-secondary">{task.durationMin}min</span>
                  {task.urgency >= 4 && (
                    <span className="text-xs text-danger bg-danger/10 rounded px-1.5 py-0.5 font-medium">
                      Urgent
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-3 gap-3"
      >
        <button className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary/30 transition-all group">
          <Plus size={20} className="text-primary group-hover:scale-110 transition-transform" />
          <span className="text-xs font-medium text-text-secondary">Add Task</span>
        </button>
        <button className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary/30 transition-all group">
          <Clock size={20} className="text-secondary group-hover:scale-110 transition-transform" />
          <span className="text-xs font-medium text-text-secondary">Log</span>
        </button>
        <Link
          href="/dashboard/chat"
          className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary/30 transition-all group"
        >
          <MessageCircle size={20} className="text-success group-hover:scale-110 transition-transform" />
          <span className="text-xs font-medium text-text-secondary">Ask COMMAND</span>
        </Link>
      </motion.div>

      {/* Balance summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-6 text-center"
      >
        <h3 className="font-bold mb-4">This Week&apos;s Balance</h3>
        <LifeBalanceRing
          work={balance.work}
          home={balance.home}
          personal={balance.personal}
          size={180}
          strokeWidth={12}
        />
        <p className="text-sm text-text-secondary mt-4 max-w-md mx-auto">
          You&apos;re running {balance.work > 50 ? `${balance.work - 50}% above` : "at"} your
          work target. Consider protecting Friday afternoon for something personal.
        </p>
      </motion.div>

      {/* Evening debrief CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Link
          href="/dashboard/debrief"
          className="block glass-card rounded-xl p-5 hover:border-primary/30 transition-all group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Evening Debrief</p>
              <p className="text-xs text-text-secondary mt-0.5">
                Review your day and preview tomorrow
              </p>
            </div>
            <ArrowRight
              size={18}
              className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all"
            />
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
