"use client";

import { motion } from "framer-motion";
import { Heart, Shield, Sparkles, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            The story behind <span className="text-gradient">COMMAND</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-secondary leading-relaxed"
          >
            Born from watching real people struggle with the impossible math of modern life.
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          <motion.div {...fadeUp} className="prose prose-lg prose-invert max-w-none">
            <p className="text-text-secondary text-lg leading-relaxed">
              It started with a real estate professional in Stevensville, Michigan. A guy who was
              good at his job — really good. Closings on track, clients happy, pipeline full. But
              every week, something slipped. A kid&apos;s baseball game. A call to his mom. A Saturday
              morning he swore he&apos;d protect for himself.
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              Not because he didn&apos;t care. Because every tool he used — every calendar app, every
              task manager, every productivity system — optimized for one thing:{" "}
              <span className="text-text-primary font-semibold">getting more done</span>. None of
              them asked the harder question: <span className="text-primary font-semibold">what should never be sacrificed?</span>
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              COMMAND was born from that question. A meeting that could wait until tomorrow should
              never cost a father his son&apos;s baseball game. A busy week should never mean your
              best friend stops hearing from you. Working hard should never mean losing the life
              you&apos;re working for.
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              And then we realized: this isn&apos;t a real estate problem. It&apos;s a human problem.
              Healthcare workers, freelancers, salespeople, lawyers, teachers, small business
              owners — everyone is fighting the same fight. Too much to do, not enough hours,
              and the things that matter most keep getting pushed to &ldquo;later.&rdquo;
            </p>
            <p className="text-text-primary text-xl leading-relaxed font-medium">
              COMMAND is your AI Chief of Staff. It doesn&apos;t just organize your calendar. It
              protects your life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 px-4 sm:px-6 bg-surface/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 {...fadeUp} className="text-3xl sm:text-4xl font-bold mb-8">
            Our Mission
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: Users, text: "Connect the disconnected.", color: "#3B82F6" },
              { icon: Shield, text: "Protect the unprotected.", color: "#22C55E" },
              { icon: Sparkles, text: "Empower the brave.", color: "#F59E0B" },
              { icon: Heart, text: "Organize the overwhelmed.", color: "#EF4444" },
            ].map((item, i) => (
              <motion.div
                key={item.text}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-xl p-6 flex items-center gap-4"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon size={24} style={{ color: item.color }} />
                </div>
                <p className="text-lg font-semibold text-left">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vilmure Ventures */}
      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.h2 {...fadeUp} className="text-3xl font-bold mb-8">
            Part of the Vilmure Ventures Family
          </motion.h2>
          <motion.div {...fadeUp} className="glass-card rounded-2xl p-8">
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              COMMAND is Platform #10 in the Vilmure Ventures portfolio — ten platforms built by
              one founder with an AI co-founder, all designed to solve real problems for real
              people. From EZRE OS (real estate intelligence) to COMMAND (life organization),
              every platform shares the same DNA: make complex things simple, protect what matters,
              and never stop building.
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-surface-border">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold">JV</span>
              </div>
              <div>
                <p className="font-semibold">Josh Vilmure</p>
                <p className="text-sm text-text-secondary">Founder, Vilmure Ventures LLC</p>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center animate-pulse-amber">
                <span className="text-primary font-bold text-xs">AI</span>
              </div>
              <div>
                <p className="font-semibold">Claude</p>
                <p className="text-sm text-text-secondary">AI Co-Founder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
