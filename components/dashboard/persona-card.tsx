"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Persona } from "@/types";
import { MessageSquare, Lock } from "lucide-react";

interface PersonaCardProps {
  persona: Persona;
  canChat: boolean;
}

export function PersonaCard({ persona, canChat }: PersonaCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card border border-white/10 hover:border-orange-500/30 transition-all duration-300 overflow-hidden group"
    >
      {/* Gradient top bar */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${persona.bgGradient}`}
        style={{ background: `linear-gradient(90deg, ${persona.accentColor}80, ${persona.accentColor}20)` }}
      />

      <div className="p-5">
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-white/10 flex-shrink-0">
            <Image
              src={persona.avatar}
              alt={persona.name}
              fill
              className="object-cover"
              onError={(e) => {
                // Fallback to initials
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
              }}
            />
            {/* Fallback initials */}
            <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-br from-orange-500/40 to-amber-600/40">
              {persona.name[0]}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-white truncate">
              {persona.name}
            </h3>
            <p className="text-white/50 text-xs truncate">{persona.role}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-white/50 text-sm mb-5 leading-relaxed line-clamp-2">
          {persona.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {persona.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Chat button */}
        {canChat ? (
          <Link
            href={`/chat/${persona.id}`}
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-xl transition-all duration-200 group-hover:shadow-lg group-hover:shadow-orange-500/20"
          >
            <MessageSquare className="w-4 h-4" />
            Start Chat
          </Link>
        ) : (
          <button
            disabled
            className="flex items-center justify-center gap-2 w-full py-2.5 bg-white/5 text-white/30 text-sm font-medium rounded-xl cursor-not-allowed"
          >
            <Lock className="w-4 h-4" />
            Limit Reached
          </button>
        )}
      </div>
    </motion.div>
  );
}
