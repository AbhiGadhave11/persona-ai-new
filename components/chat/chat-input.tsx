"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
  isLoading: boolean;
  personaName: string;
}

export function ChatInput({
  onSend,
  disabled,
  isLoading,
  personaName,
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  }, [value]);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled || isLoading) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isDisabledFully = disabled && !isLoading;

  return (
    <div className="glass border border-white/10 rounded-2xl overflow-hidden focus-within:border-orange-500/30 transition-colors">
      <div className="flex items-end gap-3 p-3">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            isDisabledFully
              ? "Daily limit reached. Come back tomorrow."
              : `Ask ${personaName} anything... (Enter to send)`
          }
          disabled={disabled}
          rows={1}
          className="flex-1 bg-transparent text-white placeholder:text-white/30 text-sm resize-none outline-none min-h-[24px] max-h-[160px] py-1 disabled:cursor-not-allowed"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={!value.trim() || disabled || isLoading}
          className="flex-shrink-0 w-9 h-9 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-white/10 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 text-white animate-spin" />
          ) : (
            <Send className="w-4 h-4 text-white" />
          )}
        </motion.button>
      </div>

      <div className="px-3 pb-2">
        <p className="text-xs text-white/20">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
