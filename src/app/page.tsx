"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  Heart,
  Scale,
  Shield,
  Stethoscope,
  Sun,
  Sunrise,
  Moon,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import LifeBalanceRing from "@/components/LifeBalanceRing";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const industries = [
  { icon: Building2, name: "Real Estate", example: "Auto-prep showing sheets before every client tour" },
  { icon: Stethoscope, name: "Healthcare", example: "Protect patient hours and prevent burnout scheduling" },
  { icon: Zap, name: "Freelancer", example: "Balance billable hours with personal project time" },
  { icon: Briefcase, name: "Sales", example: "Context cards before every prospect meeting" },
  { icon: Scale, name: "Legal", example: "Billable hour tracking that respects your life" },
  { icon: GraduationCap, name: "Education", example: "Separate class prep, office hours, and family time" },
  { icon: Users, name: "Small Business", example: "Wear every hat without dropping any" },
];

const plans = [
  {
    name: "Free Forever",
    price: "$0",
    period: "",
    highlight: true,
    features: [
      "Morning Briefing",
      "Evening Debrief",
      "Life Balance Score",
      "3 Sacred Events",
      "Manual event entry",
    ],
  },
  {
    name: "Pro",
    price: "$14.99",
    period: "/mo",
    highlight: false,
    features: [
      "Everything in Free",
      "Unlimited Sacred Events",
      "Calendar sync (Google, Outlook)",
      "AI Chat Co-Pilot",
      "Context Cards",
      "Relationship radar",
      "Energy-based scheduling",
      "Industry Modules",
    ],
  },
  {
    name: "Team",
    price: "$9.99",
    period: "/user/mo",
    highlight: false,
    features: [
      "Everything in Pro",
      "Shared calendars",
      "Team balance dashboard",
      "Manager insights",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    highlight: false,
    features: [
      "Everything in Team",
      "SSO & SAML",
      "Custom integrations",
      "Dedicated success manager",
      "SLA guarantee",
      "On-prem deployment",
    ],
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Ambient background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        </div>

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <LifeBalanceRing work={50} home={30} personal={20} size={160} strokeWidth={10} showLabels={false} showCenter={false} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-5xl sm:text-7xl font-bold tracking-tight mb-6"
          >
            Your AI{" "}
            <span className="text-gradient">Chief of Staff</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl sm:text-2xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            COMMAND doesn&apos;t just organize your calendar.
            <br />
            It protects your life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/signup"
              className="px-8 py-3.5 rounded-xl bg-primary text-black font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 flex items-center gap-2 group"
            >
              Get Started Free
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#rituals"
              className="px-8 py-3.5 rounded-xl border border-surface-border text-text-secondary font-medium hover:text-text-primary hover:border-text-secondary/30 transition-all"
            >
              See How It Works
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-text-secondary/30 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-text-secondary/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-5xl font-bold text-center mb-16 leading-tight">
            Every scheduling app optimizes for <span className="text-secondary">productivity</span>.
            <br />
            None of them optimize for <span className="text-gradient">life</span>.
          </motion.h2>

          <div className="space-y-8">
            {[
              "You missed your daughter's recital because a meeting ran over that could have been an email.",
              "You haven't called your best friend in a month because \"something always comes up.\"",
              "You go to bed every night replaying the things you forgot to do.",
            ].map((pain, i) => (
              <motion.div
                key={i}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card rounded-xl p-6 sm:p-8"
              >
                <p className="text-lg sm:text-xl text-text-secondary leading-relaxed italic font-serif">
                  &ldquo;{pain}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>

          <motion.p
            {...fadeUp}
            className="text-center text-2xl sm:text-3xl font-bold mt-16 text-gradient"
          >
            COMMAND changes that.
          </motion.p>
        </div>
      </section>

      {/* Three Rituals */}
      <section id="rituals" className="py-24 sm:py-32 px-4 sm:px-6 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Three Rituals. Total Clarity.
          </motion.h2>
          <motion.p {...fadeUp} className="text-text-secondary text-center mb-16 text-lg max-w-2xl mx-auto">
            COMMAND structures your day around three powerful moments that keep you grounded and in control.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Sunrise,
                title: "Morning Briefing",
                time: "60 seconds",
                description:
                  "Full clarity before you open your email. COMMAND has already planned your perfect day — priorities set, sacred events protected, flexible items ready to shift.",
                color: "#F59E0B",
              },
              {
                icon: Sun,
                title: "Live Co-Pilot",
                time: "All day",
                description:
                  "Context before every call. Real-time reprioritization when plans change. One-tap logging after every interaction. Your Chief of Staff is always on.",
                color: "#3B82F6",
              },
              {
                icon: Moon,
                title: "Evening Debrief",
                time: "2 minutes",
                description:
                  "What you accomplished. What moved forward. Tomorrow's preview. Your win. Sleep without anxiety — everything is handled.",
                color: "#22C55E",
              },
            ].map((ritual, i) => (
              <motion.div
                key={ritual.title}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card rounded-2xl p-8 hover:border-primary/30 transition-all group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${ritual.color}20` }}
                >
                  <ritual.icon size={24} style={{ color: ritual.color }} />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold">{ritual.title}</h3>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-surface border border-surface-border text-text-secondary">
                    {ritual.time}
                  </span>
                </div>
                <p className="text-text-secondary leading-relaxed">
                  {ritual.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Life Balance Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Work. Home. Personal.
          </motion.h2>
          <motion.p {...fadeUp} className="text-2xl text-text-secondary text-center mb-16">
            COMMAND protects all three.
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp}>
              <LifeBalanceRing work={55} home={30} personal={15} size={280} strokeWidth={16} />
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  icon: Shield,
                  color: "#22C55E",
                  text: "When a meeting tries to overlap with your son's game, COMMAND blocks it and suggests three alternative times.",
                },
                {
                  icon: Heart,
                  color: "#EF4444",
                  text: "When you've worked 60 hours this week, COMMAND protects your Saturday morning.",
                },
                {
                  icon: Users,
                  color: "#3B82F6",
                  text: "When you haven't connected with a friend in 3 weeks, COMMAND gently nudges.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  {...stagger}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex gap-4 items-start"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon size={20} style={{ color: item.color }} />
                  </div>
                  <p className="text-lg text-text-secondary leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industry Modules */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-4xl font-bold text-center mb-4">
            COMMAND speaks your profession.
          </motion.h2>
          <motion.p {...fadeUp} className="text-text-secondary text-center mb-12 text-lg">
            Industry-specific intelligence built in from day one.
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((ind, i) => (
              <motion.div
                key={ind.name}
                {...stagger}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card rounded-xl p-5 hover:border-primary/30 transition-all group cursor-default"
              >
                <ind.icon size={24} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-sm mb-1">{ind.name}</h3>
                <p className="text-xs text-text-secondary leading-relaxed">{ind.example}</p>
              </motion.div>
            ))}
          </div>

          <motion.p {...fadeUp} className="text-center text-text-secondary text-sm mt-8">
            More modules coming. COMMAND gets smarter for your industry.
          </motion.p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 sm:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Start free. Upgrade when you&apos;re ready.
          </motion.h2>
          <motion.p {...fadeUp} className="text-text-secondary text-center mb-12 text-lg">
            Morning Briefing + Evening Debrief + Life Balance Score. Free forever.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                {...stagger}
                transition={{ duration: 0.5, delay: i * 0.1 }}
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
                <h3 className="font-bold text-lg mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold tabular-nums">{plan.price}</span>
                  {plan.period && <span className="text-text-secondary text-sm">{plan.period}</span>}
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-text-secondary">
                      <Check size={16} className="text-success flex-shrink-0 mt-0.5" />
                      {f}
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
                  {plan.price === "Custom" ? "Contact Us" : "Start Free"}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 bg-surface/30">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-5xl font-bold mb-6">
            Ready to take <span className="text-gradient">command</span>?
          </motion.h2>
          <motion.p {...fadeUp} className="text-xl text-text-secondary mb-10">
            Your first Morning Briefing is waiting. Three questions. Zero setup. Immediate clarity.
          </motion.p>
          <motion.div {...fadeUp}>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-primary text-black font-semibold text-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 group"
            >
              Get Started Free
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
