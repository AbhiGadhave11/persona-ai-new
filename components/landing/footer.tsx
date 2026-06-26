import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-base gradient-text">
              Persona AI
            </span>
          </Link>

          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/" className="hover:text-white/70 transition-colors">
              Home
            </Link>
            <Link href="/login" className="hover:text-white/70 transition-colors">
              Login
            </Link>
            <Link href="/signup" className="hover:text-white/70 transition-colors">
              Sign Up
            </Link>
          </div>

          <p className="text-sm text-white/30">
            © {new Date().getFullYear()} Persona AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
