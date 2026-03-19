"use client";

import { motion } from "framer-motion";
import { differenceInDays } from "date-fns";
import {
  AlertTriangle,
  Briefcase,
  Heart,
  Search,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { demoContacts } from "@/lib/demo-data";

const categoryColor: Record<string, string> = {
  work: "#3B82F6",
  home: "#22C55E",
  personal: "#F59E0B",
};

const relationshipIcon: Record<string, typeof User> = {
  client: Briefcase,
  colleague: Users,
  friend: Heart,
  family: Heart,
  other: User,
};

function getHealthStatus(contact: typeof demoContacts[0]) {
  const daysSince = differenceInDays(new Date(), new Date(contact.lastContactedAt));
  if (daysSince <= contact.contactFrequency) return "green";
  if (daysSince <= contact.contactFrequency * 1.5) return "amber";
  return "red";
}

const healthColors = {
  green: "bg-success",
  amber: "bg-warning",
  red: "bg-danger",
};

export default function ContactsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const filtered = demoContacts.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || c.relationship === filter || c.category === filter;
    return matchesSearch && matchesFilter;
  });

  const overdue = demoContacts.filter((c) => getHealthStatus(c) === "red");

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-bold">Contacts</h1>
        <button className="px-4 py-2 rounded-lg bg-primary text-black text-sm font-semibold hover:bg-primary/90 transition-colors">
          + Add Contact
        </button>
      </div>

      {/* Overdue banner */}
      {overdue.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-danger/10 border border-danger/20 rounded-xl p-4 flex items-center gap-3"
        >
          <AlertTriangle size={18} className="text-danger flex-shrink-0" />
          <p className="text-sm">
            <span className="font-semibold">{overdue.length} contact{overdue.length > 1 ? "s" : ""}</span>{" "}
            overdue for a check-in:{" "}
            {overdue.map((c) => c.name).join(", ")}
          </p>
        </motion.div>
      )}

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-surface border border-surface-border text-sm text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {["all", "client", "colleague", "friend", "family", "work", "home", "personal"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filter === f
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "bg-surface border border-surface-border text-text-secondary hover:text-text-primary"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Contact list */}
      <div className="space-y-2">
        {filtered.map((contact, i) => {
          const health = getHealthStatus(contact);
          const daysSince = differenceInDays(new Date(), new Date(contact.lastContactedAt));
          const Icon = relationshipIcon[contact.relationship] || User;

          return (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass-card rounded-xl p-4 flex items-center gap-4 hover:border-primary/20 transition-all cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${categoryColor[contact.category]}20` }}
              >
                <Icon size={18} style={{ color: categoryColor[contact.category] }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-sm truncate">{contact.name}</p>
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${healthColors[health]}`} />
                  {health === "red" && (
                    <span className="text-xs text-danger bg-danger/10 rounded px-1.5 py-0.5 font-medium">
                      Overdue
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary truncate">
                  {contact.company ? `${contact.company} · ` : ""}
                  {contact.relationship} · Last contacted {daysSince}d ago
                </p>
              </div>

              <div
                className="w-2 h-8 rounded-full flex-shrink-0"
                style={{ backgroundColor: categoryColor[contact.category] }}
              />
            </motion.div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">No contacts match your search.</p>
        </div>
      )}
    </div>
  );
}
