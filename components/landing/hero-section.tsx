"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Zap } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-600/5 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-3xl" />
        
        {/* India flag colors subtle accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933] via-white/20 to-[#138808] opacity-60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-orange-500/20 text-sm text-orange-300 mb-8"
          >
            <Zap className="w-4 h-4" />
            Powered by Gemini 2.5 Flash
          </motion.div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            <span className="text-white">Talk with </span>
            <span className="gradient-text">AI Personalities</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Chat with famous personalities powered by AI. Have real
            conversations with world leaders, visionaries, and icons who shaped
            history.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="group flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
            >
              <Sparkles className="w-5 h-5" />
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={process.env.NEXT_PUBLIC_DEMO_VIDEO_URL || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 glass border border-white/10 hover:border-white/20 text-white font-medium rounded-xl transition-all duration-200"
            >
              <Play className="w-5 h-5 text-orange-400" />
              Watch Demo
            </a>
          </div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/40 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              AI always in character
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              3 free prompts daily
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              No credit card required
            </div>
          </motion.div>
        </motion.div>

        {/* Hero persona preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 relative max-w-3xl mx-auto"
        >
          <div className="glass-card p-6 glow-orange">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                N
              </div>
              <div className="glass rounded-2xl rounded-tl-none px-4 py-3 text-left flex-1">
                <p className="text-white/90 text-sm leading-relaxed">
                  Mitron, India is no longer the country of yesterday. With the
                  vision of Atmanirbhar Bharat and the spirit of our 1.4 billion
                  citizens, we are building a New India that will be the
                  world&apos;s third-largest economy by 2030. What would you
                  like to know about our journey?
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex-1 glass rounded-xl px-4 py-3 text-white/30 text-sm text-left">
                Ask Narendra Modi anything...
              </div>
              <button className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          {/* Label */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 glass border border-orange-500/30 rounded-full text-xs text-orange-300">
            Live Preview
          </div>
        </motion.div>
      </div>
    </section>
  );
}
