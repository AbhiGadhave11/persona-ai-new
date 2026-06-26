"use client";

import { motion } from "framer-motion";
import { LogIn, Users, MessageSquare, Sparkles } from "lucide-react";

const steps = [
  {
    icon: LogIn,
    title: "Login",
    description: "Sign in with your Google account in seconds. No setup, no configuration — you're ready to chat immediately.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: Users,
    title: "Choose Persona",
    description: "Browse our growing collection of AI personalities. Each one is meticulously crafted to reflect the real person's voice.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: MessageSquare,
    title: "Ask Questions",
    description: "Type anything — policy questions, personal advice, historical insights, or just casual conversation.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Sparkles,
    title: "Get AI Responses",
    description: "Receive thoughtful, in-character responses powered by Gemini AI. Every answer feels genuinely authentic.",
    color: "from-purple-500 to-pink-500",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-orange-400 font-medium text-sm uppercase tracking-widest mb-4">
            How it works
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            From signup to conversation
            <br />
            <span className="gradient-text">in under 60 seconds</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative text-center"
              >
                {/* Step number */}
                <div className="relative inline-flex mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border border-white/10 flex items-center justify-center text-xs font-bold text-white/60">
                    {index + 1}
                  </div>
                </div>

                <h3 className="font-display font-semibold text-xl text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-20"
        >
          <a
            href="/signup"
            className="inline-flex items-center gap-2 px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 text-lg"
          >
            Start Chatting Now
            <Sparkles className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
