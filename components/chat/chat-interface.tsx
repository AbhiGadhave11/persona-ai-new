"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Persona, Message, UsageData } from "@/types";
import { generateId } from "@/utils";
import { MessageBubble } from "@/components/chat/message-bubble";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { ChatInput } from "@/components/chat/chat-input";
import {
  ArrowLeft,
  Sparkles,
  AlertCircle,
  Trash2,
} from "lucide-react";

interface ChatInterfaceProps {
  persona: Persona;
  usage: UsageData;
  canChat: boolean;
}

export function ChatInterface({
  persona,
  usage: initialUsage,
  canChat: initialCanChat,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [usage, setUsage] = useState(initialUsage);
  const [canChat, setCanChat] = useState(initialCanChat);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  // Welcome message on mount
  useEffect(() => {
    const welcome: Message = {
      id: generateId(),
      role: "assistant",
      content: `Namaste! I am ${persona.name}. It is my pleasure to speak with you today. What would you like to discuss?`,
      timestamp: new Date(),
    };
    setMessages([welcome]);
  }, [persona.name]);

  const sendMessage = async (content: string) => {
    if (!canChat || isLoading) return;

    const userMessage: Message = {
      id: generateId(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => m.id !== messages[0]?.id || messages.length > 1) // skip welcome for API
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personaId: persona.id,
          message: content,
          history,
        }),
      });

      if (!response.ok) {
        const error = await response.json();

        if (response.status === 429) {
          setCanChat(false);
          setUsage((prev) => ({ ...prev, count: prev.limit }));
          toast.error("Daily limit reached. Come back tomorrow!");
          return;
        }

        throw new Error(error.error || "Failed to get response");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      // Update usage from response
      if (data.usage) {
        setUsage(data.usage);
        if (data.usage.count >= data.usage.limit) {
          setCanChat(false);
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: generateId(),
        role: "assistant",
        content: `Namaste! I am ${persona.name}. It is my pleasure to speak with you today. What would you like to discuss?`,
        timestamp: new Date(),
      },
    ]);
    toast.success("Chat cleared");
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <div className="hidden md:flex flex-col w-64 glass border-r border-white/5 p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-display font-bold text-base gradient-text">
            Persona AI
          </span>
        </Link>

        {/* Persona info */}
        <div className="glass-card p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
              <Image
                src={persona.avatar}
                alt={persona.name}
                fill
                className="object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white bg-gradient-to-br from-orange-500/40 to-amber-600/40">
                {persona.name[0]}
              </div>
            </div>
            <div>
              <p className="text-white font-medium text-sm">{persona.name}</p>
              <p className="text-white/40 text-xs">{persona.role}</p>
            </div>
          </div>
          <div
            className="w-full h-0.5 rounded-full opacity-60"
            style={{
              background: `linear-gradient(90deg, ${persona.accentColor}, transparent)`,
            }}
          />
        </div>

        {/* Usage in sidebar */}
        <div className="glass rounded-xl p-3 mb-4">
          <p className="text-white/40 text-xs mb-2">Today&apos;s Usage</p>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-white/60">
              <span className="text-orange-400 font-bold">{usage.count}</span> / {usage.limit}
            </span>
            <span className="text-white/30">prompts</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-1.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
              style={{ width: `${Math.min((usage.count / usage.limit) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="flex-1" />

        {/* Actions */}
        <div className="space-y-2">
          <button
            onClick={clearChat}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-white/40 hover:text-white/70 hover:bg-white/5 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Clear chat
          </button>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-white/40 hover:text-white/70 hover:bg-white/5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to dashboard
          </Link>
        </div>

        <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3">
          <UserButton appearance={{ elements: { avatarBox: "w-8 h-8" } }} />
          <span className="text-white/40 text-xs">Account</span>
        </div>
      </div>

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 glass border-b border-white/5">
          <Link href="/dashboard" className="flex items-center gap-2 text-white/60 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg overflow-hidden bg-white/10 relative">
              <Image src={persona.avatar} alt={persona.name} fill className="object-cover" onError={(e) => {(e.target as HTMLImageElement).style.display = 'none'}} />
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white bg-orange-500/40">{persona.name[0]}</div>
            </div>
            <span className="text-white text-sm font-medium">{persona.name}</span>
          </div>

          <UserButton appearance={{ elements: { avatarBox: "w-7 h-7" } }} />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <MessageBubble message={message} persona={persona} />
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <TypingIndicator persona={persona} />
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Limit reached banner */}
        {!canChat && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-4 mb-4 px-4 py-3 glass border border-red-500/20 rounded-xl flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-sm text-white/70">
              You&apos;ve reached today&apos;s free limit of {usage.limit} prompts.{" "}
              <span className="text-white">Please come back tomorrow.</span>
            </p>
          </motion.div>
        )}

        {/* Input */}
        <div className="px-4 pb-6">
          <ChatInput
            onSend={sendMessage}
            disabled={!canChat || isLoading}
            isLoading={isLoading}
            personaName={persona.name}
          />
        </div>
      </div>
    </div>
  );
}
