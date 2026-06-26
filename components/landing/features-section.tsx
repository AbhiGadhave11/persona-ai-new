"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Users,
  Zap,
  Shield,
  Gift,
  Brain,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Conversations",
    description:
      "Engage in rich, contextual conversations powered by Gemini 2.5 Flash. Every response stays true to the persona's voice and worldview.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
  },
  {
    icon: Users,
    title: "Multiple Personas",
    description:
      "Chat with a growing roster of world leaders, thinkers, and icons. Each persona has a unique voice built from deep character research.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    icon: Zap,
    title: "Fast Responses",
    description:
      "Sub-second AI response times powered by Gemini Flash. No waiting, no buffering — conversations flow naturally.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: Shield,
    title: "Secure Login",
    description:
      "Enterprise-grade authentication via Clerk. Your conversations and data are protected with bank-level security standards.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    icon: Gift,
    title: "Free Daily Usage",
    description:
      "Start for free with 3 daily prompts. No credit card needed — explore and discover the power of AI personas risk-free.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: MessageSquare,
    title: "Markdown Rendering",
    description:
      "Rich text formatting in every message. Lists, bold text, quotes — the AI communicates with the full expressiveness of a real conversation.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function FeaturesSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-medium text-sm uppercase tracking-widest mb-4">
            Features
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Everything you need to
            <br />
            <span className="gradient-text">connect with history</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            A carefully crafted set of tools that make AI persona conversations
            feel authentic, safe, and endlessly engaging.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`glass-card p-6 border ${feature.border} hover:border-opacity-60 group cursor-default transition-all duration-300 hover:-translate-y-1`}
            >
              <div
                className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
