"use client";

import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Message, Persona } from "@/types";
import { formatDate } from "@/utils";
import { User } from "lucide-react";

interface MessageBubbleProps {
  message: Message;
  persona: Persona;
}

export function MessageBubble({ message, persona }: MessageBubbleProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex items-end justify-end gap-3">
        <div className="max-w-[80%] sm:max-w-[65%]">
          <div className="px-4 py-3 rounded-2xl rounded-br-sm bg-orange-500/20 border border-orange-500/20">
            <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </div>
          <p className="text-right text-xs text-white/20 mt-1 pr-1">
            {formatDate(message.timestamp)}
          </p>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mb-5">
          <User className="w-4 h-4 text-white/60" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-3">
      {/* Persona avatar */}
      <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mb-5 bg-white/10">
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

      <div className="max-w-[80%] sm:max-w-[65%]">
        <div className="px-4 py-3 rounded-2xl rounded-bl-sm glass border border-white/10">
          <div className="prose-chat text-white/85">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
        <p className="text-xs text-white/20 mt-1 pl-1">
          {persona.name} · {formatDate(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
