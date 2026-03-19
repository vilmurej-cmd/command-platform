"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Calendar,
  Clock,
  LogOut,
  Shield,
  Sliders,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getUser, saveUser, logout } from "@/lib/store";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(getUser());
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleSave = () => {
    saveUser(user);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold">Settings</h1>
        {saved && (
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-success font-medium"
          >
            Saved!
          </motion.span>
        )}
      </div>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <User size={18} className="text-primary" />
          <h2 className="font-bold">Profile</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">Name</label>
            <input
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg bg-surface border border-surface-border text-text-primary focus:outline-none focus:border-primary/50 transition-colors text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">Email</label>
            <input
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg bg-surface border border-surface-border text-text-primary focus:outline-none focus:border-primary/50 transition-colors text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">Industry</label>
            <select
              value={user.industry}
              onChange={(e) => setUser({ ...user, industry: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg bg-surface border border-surface-border text-text-primary focus:outline-none focus:border-primary/50 transition-colors text-sm"
            >
              <option value="">Select...</option>
              <option value="real_estate">Real Estate</option>
              <option value="healthcare">Healthcare</option>
              <option value="freelance">Freelancer</option>
              <option value="sales">Sales</option>
              <option value="legal">Legal</option>
              <option value="education">Education</option>
              <option value="small_business">Small Business</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Briefing Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Clock size={18} className="text-primary" />
          <h2 className="font-bold">Briefing Times</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-text-secondary mb-1">Morning Briefing</label>
            <input
              type="time"
              defaultValue="07:00"
              className="w-full px-4 py-2.5 rounded-lg bg-surface border border-surface-border text-text-primary focus:outline-none focus:border-primary/50 transition-colors text-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-1">Evening Debrief</label>
            <input
              type="time"
              defaultValue="20:00"
              className="w-full px-4 py-2.5 rounded-lg bg-surface border border-surface-border text-text-primary focus:outline-none focus:border-primary/50 transition-colors text-sm"
            />
          </div>
        </div>
      </motion.div>

      {/* Life Balance Target */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sliders size={18} className="text-primary" />
          <h2 className="font-bold">Life Balance Target</h2>
        </div>
        <div className="space-y-4">
          {[
            { label: "Work", key: "work" as const, color: "#3B82F6" },
            { label: "Home", key: "home" as const, color: "#22C55E" },
            { label: "Personal", key: "personal" as const, color: "#F59E0B" },
          ].map((cat) => (
            <div key={cat.key}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <label className="text-sm">{cat.label}</label>
                </div>
                <span className="text-sm font-semibold tabular-nums">
                  {user.balanceTarget[cat.key]}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={user.balanceTarget[cat.key]}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setUser({
                    ...user,
                    balanceTarget: { ...user.balanceTarget, [cat.key]: val },
                  });
                }}
                className="w-full accent-primary"
              />
            </div>
          ))}
          <p className="text-xs text-text-secondary">
            Total: {user.balanceTarget.work + user.balanceTarget.home + user.balanceTarget.personal}%
            {user.balanceTarget.work + user.balanceTarget.home + user.balanceTarget.personal !== 100 && (
              <span className="text-warning ml-1">(should equal 100%)</span>
            )}
          </p>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Bell size={18} className="text-primary" />
          <h2 className="font-bold">Notifications</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: "Morning Briefing", desc: "Daily briefing at your configured time", defaultChecked: true },
            { label: "Evening Debrief", desc: "Daily debrief and tomorrow preview", defaultChecked: true },
            { label: "Context Cards", desc: "5-minute reminders before meetings", defaultChecked: true },
            { label: "Relationship Nudges", desc: "When contacts are overdue for check-in", defaultChecked: true },
            { label: "Balance Warnings", desc: "When you exceed your work hour target", defaultChecked: false },
          ].map((pref) => (
            <label key={pref.label} className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="text-sm font-medium group-hover:text-primary transition-colors">{pref.label}</p>
                <p className="text-xs text-text-secondary">{pref.desc}</p>
              </div>
              <input
                type="checkbox"
                defaultChecked={pref.defaultChecked}
                className="w-5 h-5 rounded accent-primary"
              />
            </label>
          ))}
        </div>
      </motion.div>

      {/* Calendars */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Calendar size={18} className="text-primary" />
          <h2 className="font-bold">Calendars</h2>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          Connect your calendars so COMMAND can build your briefings from real data.
        </p>
        <button className="px-4 py-2.5 rounded-lg border border-surface-border text-sm font-medium hover:border-primary/30 transition-all flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Connect Google Calendar
        </button>
      </motion.div>

      {/* Sacred Times */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <Shield size={18} className="text-success" />
          <h2 className="font-bold">Sacred Times</h2>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          Recurring time blocks that COMMAND will always protect.
        </p>
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between bg-success/10 rounded-lg px-4 py-3">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-success" />
              <span className="text-sm">Saturday Morning — Personal Time</span>
            </div>
            <span className="text-xs text-text-secondary">8:00 AM – 12:00 PM</span>
          </div>
          <div className="flex items-center justify-between bg-success/10 rounded-lg px-4 py-3">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-success" />
              <span className="text-sm">Sunday — Family Day</span>
            </div>
            <span className="text-xs text-text-secondary">All day</span>
          </div>
        </div>
        <button className="text-sm text-primary hover:underline">+ Add Sacred Time</button>
      </motion.div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleSave}
          className="flex-1 py-2.5 rounded-lg bg-primary text-black font-semibold text-sm hover:bg-primary/90 transition-all"
        >
          Save Changes
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 py-2.5 px-6 rounded-lg border border-danger/30 text-danger text-sm font-medium hover:bg-danger/10 transition-all"
        >
          <LogOut size={16} />
          Log Out
        </button>
      </div>
    </div>
  );
}
