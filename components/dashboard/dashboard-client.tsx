"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Persona, UsageData } from "@/types";
import { PersonaCard } from "@/components/dashboard/persona-card";
import { UsageMeter } from "@/components/dashboard/usage-meter";
import { Sparkles, LayoutDashboard } from "lucide-react";

interface DashboardClientProps {
  firstName: string;
  usage: UsageData;
  personas: Persona[];
}

export function DashboardClient({
  firstName,
  usage,
  personas,
}: DashboardClientProps) {
  const canChat = usage.count < usage.limit;

  return (
    <div className="min-h-screen hero-bg">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg gradient-text">
                Persona AI
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </div>
              <UserButton
                appearance={{
                  elements: { avatarBox: "w-8 h-8" },
                }}
              />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-white/40 text-sm mb-1">Welcome back</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Hello, {firstName} 👋
          </h1>
        </motion.div>

        {/* Usage Meter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-12"
        >
          <UsageMeter usage={usage} />
        </motion.div>

        {/* Personas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-semibold text-white">
              Choose a Persona
            </h2>
            <span className="text-sm text-white/40">
              {personas.length} available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {personas.map((persona, index) => (
              <motion.div
                key={persona.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              >
                <PersonaCard persona={persona} canChat={canChat} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
