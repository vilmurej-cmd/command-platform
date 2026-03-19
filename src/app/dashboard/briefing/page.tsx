"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  ArrowLeft,
  MoveVertical,
  Shield,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import LifeBalanceRing from "@/components/LifeBalanceRing";
import { getTodayEvents, getWeekBalance } from "@/lib/demo-data";

const categoryColor: Record<string, string> = {
  work: "#3B82F6",
  home: "#22C55E",
  personal: "#F59E0B",
};

interface ContextCard {
  who: { name: string; role: string; company?: string; relationship: string };
  last_interaction: string;
  their_priority: string;
  your_goal: string;
  quick_facts: string[];
}

export default function BriefingPage() {
  const [name, setName] = useState("Josh");
  const [contextCard, setContextCard] = useState<ContextCard | null>(null);
  const [contextFor, setContextFor] = useState("");
  const events = getTodayEvents();
  const balance = getWeekBalance();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("command_user");
      if (stored) {
        const user = JSON.parse(stored);
        if (user.name) setName(user.name);
      }
    } catch {}
  }, []);

  const showContext = async (contactName: string) => {
    setContextFor(contactName);
    try {
      const res = await fetch("/api/context-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact_name: contactName }),
      });
      const data = await res.json();
      setContextCard(data);
    } catch {
      setContextCard(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <Link
        href="/dashboard"
        className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm"
      >
        <ArrowLeft size={16} />
        Dashboard
      </Link>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Morning Briefing</h1>
        <p className="text-text-secondary text-sm mt-1">
          {format(new Date(), "EEEE, MMMM d, yyyy")}
        </p>
      </div>

      {/* Intensity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <span className="text-sm font-bold px-3 py-1.5 rounded-full bg-warning/10 text-warning">
          Intensity: 6/10
        </span>
        <span className="text-sm text-text-secondary">A solid but manageable day</span>
      </motion.div>

      {/* Narrative */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-6 sm:p-8"
      >
        <p className="font-serif text-lg sm:text-xl leading-relaxed text-text-secondary italic">
          Good morning, {name}. Today&apos;s a 6 out of 10 on the intensity scale. You&apos;ve got
          the Mike Green call at 10 — I&apos;ve prepped your talking points below. Your son&apos;s
          game is at 5 PM and I&apos;ve built a hard stop at 4:30 so you can make it. The marketing
          review at 2 PM is flexible — if the morning runs long, I can move it to Thursday. Your #1
          priority today is closing the consulting proposal.
        </p>
      </motion.div>

      {/* Top Priority */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-primary/10 border border-primary/20 rounded-xl p-5 flex items-center gap-3"
      >
        <Zap size={20} className="text-primary flex-shrink-0" />
        <div>
          <p className="text-xs text-primary font-medium uppercase tracking-wider mb-0.5">
            #1 Priority
          </p>
          <p className="font-semibold">Close the consulting proposal for TechCorp</p>
        </div>
      </motion.div>

      {/* Events */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="font-bold text-lg mb-4">Today&apos;s Schedule</h2>
        <div className="space-y-3">
          {events.map((event, i) => {
            const start = new Date(event.startTime);
            const end = new Date(event.endTime);

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="glass-card rounded-xl p-5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-1 rounded-full flex-shrink-0 self-stretch"
                    style={{ backgroundColor: categoryColor[event.category] }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm font-semibold tabular-nums text-text-secondary">
                        {format(start, "h:mm a")} – {format(end, "h:mm a")}
                      </span>
                      {event.isSacred && (
                        <span className="flex items-center gap-1 text-xs text-success bg-success/10 rounded-full px-2 py-0.5">
                          <Shield size={10} /> Sacred
                        </span>
                      )}
                      {event.isFlexible && (
                        <span className="flex items-center gap-1 text-xs text-text-secondary bg-surface rounded-full px-2 py-0.5">
                          <MoveVertical size={10} /> Flexible
                        </span>
                      )}
                    </div>
                    <p className="font-semibold">{event.title}</p>
                    {event.location && (
                      <p className="text-sm text-text-secondary mt-0.5">{event.location}</p>
                    )}

                    {event.attendees.length > 0 && (
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => {
                            const contactName = event.title.split(" — ")[0].replace(" with ", "").replace("Marketing Review with ", "");
                            showContext(contactName);
                          }}
                          className="text-xs text-primary bg-primary/10 rounded-lg px-3 py-1.5 hover:bg-primary/20 transition-colors"
                        >
                          View Context Card
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Context Card Overlay */}
      {contextCard && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 border-primary/20"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Context: {contextFor}</h3>
            <button
              onClick={() => setContextCard(null)}
              className="text-xs text-text-secondary hover:text-text-primary"
            >
              Close
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Who</p>
              <p className="text-sm">
                {contextCard.who.name} — {contextCard.who.role}
                {contextCard.who.company && `, ${contextCard.who.company}`}
              </p>
              <p className="text-xs text-text-secondary">{contextCard.who.relationship}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Last Interaction</p>
              <p className="text-sm text-text-secondary">{contextCard.last_interaction}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Their Priority</p>
              <p className="text-sm text-text-secondary">{contextCard.their_priority}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Your Goal</p>
              <p className="text-sm font-medium">{contextCard.your_goal}</p>
            </div>
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wider mb-1">Quick Facts</p>
              <ul className="space-y-1">
                {contextCard.quick_facts.map((fact, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <span className="text-primary mt-1">•</span> {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {/* Life Balance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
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
          Recommendation: You&apos;re running {balance.work > 50 ? `${balance.work - 50}% above` : "at"} your
          work target this week. Consider protecting Friday afternoon.
        </p>
      </motion.div>
    </div>
  );
}
