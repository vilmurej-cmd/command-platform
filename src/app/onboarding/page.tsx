"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  Moon,
  Scale,
  Stethoscope,
  Sun,
  Sunrise,
  Sunset,
  Users,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getUser, saveUser } from "@/lib/store";

const industries = [
  { id: "real_estate", icon: Building2, name: "Real Estate" },
  { id: "healthcare", icon: Stethoscope, name: "Healthcare" },
  { id: "freelance", icon: Zap, name: "Freelancer" },
  { id: "sales", icon: Briefcase, name: "Sales" },
  { id: "legal", icon: Scale, name: "Legal" },
  { id: "education", icon: GraduationCap, name: "Education" },
  { id: "small_business", icon: Users, name: "Small Business" },
  { id: "other", icon: Sun, name: "Other" },
];

const stressOptions = [
  { id: "miss_events", label: "I miss important personal events because work takes over" },
  { id: "overwhelmed", label: "I feel overwhelmed by the number of things I need to do" },
  { id: "prioritize", label: "I can never figure out what to do first" },
  { id: "follow_up", label: "I forget to follow up with people" },
  { id: "overwork", label: "I work too much and don't take care of myself" },
  { id: "anxiety", label: "I go to bed anxious about tomorrow" },
];

const energyOptions = [
  { id: "morning", icon: Sunrise, label: "Morning Person", desc: "I'm sharpest before noon" },
  { id: "afternoon", icon: Sun, label: "Afternoon Person", desc: "I peak mid-day" },
  { id: "evening", icon: Sunset, label: "Night Owl", desc: "I do my best work after 6" },
  { id: "varies", icon: Moon, label: "It Varies", desc: "Depends on the day" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState("");
  const [stresses, setStresses] = useState<string[]>([]);
  const [energy, setEnergy] = useState("");

  const toggleStress = (id: string) => {
    setStresses((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleComplete = async () => {
    const user = getUser();
    saveUser({
      ...user,
      industry,
      biggestStress: stresses,
      energyPeak: energy,
      onboarded: true,
    });
    setStep(4);
    await new Promise((r) => setTimeout(r, 2000));
    router.push("/dashboard");
  };

  const canProceed =
    (step === 1 && industry) ||
    (step === 2 && stresses.length > 0) ||
    (step === 3 && energy);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-12 max-w-xs mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 h-1.5 rounded-full overflow-hidden bg-surface">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: step >= s ? "100%" : "0%" }}
                transition={{ duration: 0.4 }}
              />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Industry */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="text-center"
            >
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">What do you do?</h1>
              <p className="text-text-secondary mb-10">
                This helps COMMAND speak your language from day one.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {industries.map((ind) => (
                  <button
                    key={ind.id}
                    onClick={() => setIndustry(ind.id)}
                    className={`glass-card rounded-xl p-5 flex flex-col items-center gap-3 transition-all hover:border-primary/30 ${
                      industry === ind.id
                        ? "!border-primary bg-primary/10 ring-1 ring-primary/30"
                        : ""
                    }`}
                  >
                    <ind.icon
                      size={28}
                      className={industry === ind.id ? "text-primary" : "text-text-secondary"}
                    />
                    <span className="text-sm font-medium">{ind.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Stress */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="text-center"
            >
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                What&apos;s your biggest daily stress?
              </h1>
              <p className="text-text-secondary mb-10">Select all that apply.</p>

              <div className="space-y-3 max-w-lg mx-auto mb-10">
                {stressOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => toggleStress(opt.id)}
                    className={`w-full text-left glass-card rounded-xl p-4 flex items-center gap-3 transition-all hover:border-primary/30 ${
                      stresses.includes(opt.id)
                        ? "!border-primary bg-primary/10"
                        : ""
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        stresses.includes(opt.id)
                          ? "border-primary bg-primary"
                          : "border-surface-border"
                      }`}
                    >
                      {stresses.includes(opt.id) && (
                        <Check size={12} className="text-black" />
                      )}
                    </div>
                    <span className="text-sm text-text-secondary">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Energy */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="text-center"
            >
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">
                When are you at your best?
              </h1>
              <p className="text-text-secondary mb-10">
                This helps COMMAND schedule high-impact work when you&apos;re sharpest.
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto mb-10">
                {energyOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setEnergy(opt.id)}
                    className={`glass-card rounded-xl p-6 flex flex-col items-center gap-3 transition-all hover:border-primary/30 ${
                      energy === opt.id
                        ? "!border-primary bg-primary/10 ring-1 ring-primary/30"
                        : ""
                    }`}
                  >
                    <opt.icon
                      size={32}
                      className={energy === opt.id ? "text-primary" : "text-text-secondary"}
                    />
                    <span className="font-semibold text-sm">{opt.label}</span>
                    <span className="text-xs text-text-secondary">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Completion */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6"
              >
                <Check size={36} className="text-success" />
              </motion.div>
              <h1 className="text-3xl font-bold mb-3">
                You&apos;re all set, {getUser().name || "friend"}!
              </h1>
              <p className="text-text-secondary text-lg mb-4">
                Your first Morning Briefing arrives tomorrow at 7 AM.
              </p>
              <div className="glass-card rounded-xl p-6 max-w-md mx-auto mb-8">
                <p className="text-sm text-text-secondary italic font-serif leading-relaxed">
                  &ldquo;Good morning. Today&apos;s a 5 out of 10 on the intensity scale. Your
                  most important action is finishing the consulting proposal. Jake&apos;s game is at
                  5 PM — I&apos;ve built a hard stop at 4:30. The marketing review is flexible and
                  can move to Thursday if needed. You&apos;ve got this.&rdquo;
                </p>
                <p className="text-xs text-text-secondary/60 mt-3">
                  Preview — your actual briefing will be personalized
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-text-secondary">
                <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                <span className="text-sm">Setting up your dashboard...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {step < 4 && (
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className={`text-sm text-text-secondary hover:text-text-primary transition-colors ${
                step === 1 ? "invisible" : ""
              }`}
            >
              Back
            </button>
            <button
              onClick={() => {
                if (step === 3) {
                  handleComplete();
                } else {
                  setStep((s) => s + 1);
                }
              }}
              disabled={!canProceed}
              className="px-6 py-2.5 rounded-lg bg-primary text-black font-semibold text-sm hover:bg-primary/90 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2 group"
            >
              {step === 3 ? "Complete Setup" : "Continue"}
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
