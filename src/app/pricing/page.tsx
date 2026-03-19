"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const plans = [
  {
    name: "Free Forever",
    price: "$0",
    period: "",
    highlight: true,
    cta: "Start Free",
    features: {
      "Morning Briefing": true,
      "Evening Debrief": true,
      "Life Balance Score": true,
      "Sacred Events": "3",
      "Calendar Sync": false,
      "AI Chat Co-Pilot": false,
      "Context Cards": false,
      "Relationship Radar": false,
      "Energy Scheduling": false,
      "Industry Modules": false,
      "Analytics": false,
      "Team Dashboard": false,
    },
  },
  {
    name: "Pro",
    price: "$14.99",
    period: "/mo",
    highlight: false,
    cta: "Start Free Trial",
    features: {
      "Morning Briefing": true,
      "Evening Debrief": true,
      "Life Balance Score": true,
      "Sacred Events": "Unlimited",
      "Calendar Sync": true,
      "AI Chat Co-Pilot": true,
      "Context Cards": true,
      "Relationship Radar": true,
      "Energy Scheduling": true,
      "Industry Modules": true,
      "Analytics": true,
      "Team Dashboard": false,
    },
  },
  {
    name: "Team",
    price: "$9.99",
    period: "/user/mo",
    highlight: false,
    cta: "Contact Sales",
    features: {
      "Morning Briefing": true,
      "Evening Debrief": true,
      "Life Balance Score": true,
      "Sacred Events": "Unlimited",
      "Calendar Sync": true,
      "AI Chat Co-Pilot": true,
      "Context Cards": true,
      "Relationship Radar": true,
      "Energy Scheduling": true,
      "Industry Modules": true,
      "Analytics": true,
      "Team Dashboard": true,
    },
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    highlight: false,
    cta: "Contact Us",
    features: {
      "Morning Briefing": true,
      "Evening Debrief": true,
      "Life Balance Score": true,
      "Sacred Events": "Unlimited",
      "Calendar Sync": true,
      "AI Chat Co-Pilot": true,
      "Context Cards": true,
      "Relationship Radar": true,
      "Energy Scheduling": true,
      "Industry Modules": true,
      "Analytics": true,
      "Team Dashboard": true,
    },
  },
];

const faqs = [
  {
    q: "Is the Free tier really free forever?",
    a: "Yes. Morning Briefing, Evening Debrief, and your Life Balance Score are free forever. No credit card required. No trial that expires. We believe everyone deserves clarity.",
  },
  {
    q: "What happens when I upgrade to Pro?",
    a: "You unlock unlimited Sacred Events, calendar sync with Google and Outlook, the AI Chat Co-Pilot, Context Cards before every meeting, relationship tracking, energy-based scheduling, and industry-specific modules.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. Cancel in one click from Settings. You'll keep Pro features until the end of your billing cycle, then gracefully return to the Free tier. No data is lost.",
  },
  {
    q: "How does the Team plan work?",
    a: "Team gives everyone on your team their own COMMAND experience, plus shared calendars, a team balance dashboard, and manager insights. It's $9.99 per user per month — less than Pro because teams grow together.",
  },
  {
    q: "Do you sell my data?",
    a: "Never. Your schedule, contacts, and life balance data are yours. We use it to generate your briefings and nothing else. No ads, no selling, no exceptions.",
  },
  {
    q: "What AI model powers COMMAND?",
    a: "COMMAND uses GPT-4o for briefing generation and conversational interactions. Your data is processed in real-time and not used to train AI models.",
  },
  {
    q: "Can I use COMMAND without connecting a calendar?",
    a: "Yes! The Free tier works entirely with manual event entry. Add events, mark them sacred or flexible, and COMMAND will build your briefings from there. Calendar sync is available on Pro.",
  },
  {
    q: "What industries are supported?",
    a: "We have modules for Real Estate, Healthcare, Freelance, Sales, Legal, Education, and Small Business. Each module adds industry-specific context to your briefings and suggestions. More modules are being developed.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold mb-4"
          >
            Simple, honest pricing.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-secondary"
          >
            Start free. The essentials are on us — forever.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-6 flex flex-col ${
                plan.highlight
                  ? "bg-primary/10 border-2 border-primary/40 relative"
                  : "glass-card"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-black text-xs font-bold">
                  Most Popular
                </span>
              )}
              <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold tabular-nums">{plan.price}</span>
                {plan.period && <span className="text-text-secondary text-sm">{plan.period}</span>}
              </div>
              <ul className="space-y-2 mb-8 flex-1">
                {Object.entries(plan.features).map(([feature, value]) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    {value === false ? (
                      <Minus size={14} className="text-text-secondary/40 flex-shrink-0" />
                    ) : (
                      <Check size={14} className="text-success flex-shrink-0" />
                    )}
                    <span className={value === false ? "text-text-secondary/40" : "text-text-secondary"}>
                      {feature}
                      {typeof value === "string" && ` (${value})`}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`w-full text-center py-2.5 rounded-lg font-semibold text-sm transition-all ${
                  plan.highlight
                    ? "bg-primary text-black hover:bg-primary/90"
                    : "bg-surface border border-surface-border text-text-primary hover:border-primary/30"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 sm:px-6 bg-surface/30">
        <div className="max-w-3xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                {...fadeUp}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl group"
              >
                <summary className="p-5 cursor-pointer font-semibold text-sm sm:text-base list-none flex items-center justify-between">
                  {faq.q}
                  <span className="text-text-secondary group-open:rotate-45 transition-transform text-xl ml-4">+</span>
                </summary>
                <div className="px-5 pb-5 pt-0 text-text-secondary text-sm leading-relaxed">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2 {...fadeUp} className="text-3xl font-bold mb-4">
            Start free today.
          </motion.h2>
          <motion.p {...fadeUp} className="text-text-secondary text-lg mb-8">
            Three questions. Zero setup. Your first Morning Briefing tomorrow.
          </motion.p>
          <motion.div {...fadeUp}>
            <Link
              href="/signup"
              className="inline-flex px-8 py-3 rounded-xl bg-primary text-black font-semibold hover:bg-primary/90 transition-all"
            >
              Get Started Free
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
