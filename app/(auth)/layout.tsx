import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen hero-bg flex flex-col">
      {/* Top accent */}
      <div className="h-1 bg-gradient-to-r from-[#FF9933] via-white/20 to-[#138808]" />
      
      <div className="flex flex-col items-center justify-center flex-1 px-4 py-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl gradient-text">
            Persona AI
          </span>
        </Link>

        {children}
      </div>
    </div>
  );
}
