"use client";

import Image from "next/image";
import { Persona } from "@/types";

interface TypingIndicatorProps {
  persona: Persona;
}

export function TypingIndicator({ persona }: TypingIndicatorProps) {
  return (
    <div className="flex items-end gap-3">
      <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-white/10">
        <Image
          src={persona.avatar}
          alt={persona.name}
          fill
          className="object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br from-orange-500/50 to-amber-600/50">
          {persona.name[0]}
        </div>
      </div>

      <div className="px-4 py-3 rounded-2xl rounded-bl-sm glass border border-white/10 flex items-center gap-1.5">
        <span
          className="typing-dot"
          style={{ animationDelay: "0ms" }}
        />
        <span
          className="typing-dot"
          style={{ animationDelay: "200ms" }}
        />
        <span
          className="typing-dot"
          style={{ animationDelay: "400ms" }}
        />
      </div>
    </div>
  );
}
