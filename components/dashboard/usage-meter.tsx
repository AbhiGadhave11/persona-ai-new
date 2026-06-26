"use client";

import { motion } from "framer-motion";
import { UsageData } from "@/types";
import { Zap, RefreshCw } from "lucide-react";

interface UsageMeterProps {
  usage: UsageData;
}

export function UsageMeter({ usage }: UsageMeterProps) {
  const percentage = (usage.count / usage.limit) * 100;
  const remaining = usage.limit - usage.count;
  const isExhausted = usage.count >= usage.limit;

  return (
    <div className="glass-card p-6 border border-white/10 max-w-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              isExhausted ? "bg-red-500/20" : "bg-orange-500/20"
            }`}
          >
            <Zap
              className={`w-4 h-4 ${
                isExhausted ? "text-red-400" : "text-orange-400"
              }`}
            />
          </div>
          <span className="text-white font-medium text-sm">Today&apos;s Usage</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-white/40">
          <RefreshCw className="w-3 h-3" />
          Resets midnight
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-white/60">
            <span
              className={`font-bold text-base ${
                isExhausted ? "text-red-400" : "text-orange-400"
              }`}
            >
              {usage.count}
            </span>
            <span className="text-white/40"> / {usage.limit} prompts used today</span>
          </span>
          {remaining > 0 && (
            <span className="text-white/40 text-xs">
              {remaining} left
            </span>
          )}
        </div>

        <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className={`h-full rounded-full ${
              isExhausted
                ? "bg-gradient-to-r from-red-500 to-rose-600"
                : percentage > 60
                ? "bg-gradient-to-r from-amber-500 to-orange-500"
                : "bg-gradient-to-r from-orange-500 to-amber-400"
            }`}
          />
        </div>
      </div>

      {isExhausted && (
        <p className="text-xs text-red-400/80 mt-2">
          You&apos;ve reached today&apos;s free limit of {usage.limit} prompts. Come back tomorrow!
        </p>
      )}
    </div>
  );
}
