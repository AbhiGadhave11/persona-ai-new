import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { Play } from "lucide-react";

export default function LoginPage() {
  const demoVideoUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL || "#";

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-2">
          Welcome back
        </h1>
        <p className="text-white/50 text-sm">
          Sign in to continue your conversations
        </p>
      </div>

      <SignIn
        appearance={{
          elements: {
            rootBox: "w-full",
            card: "bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl",
            headerTitle: "text-white font-display",
            headerSubtitle: "text-white/60",
            socialButtonsBlockButton:
              "bg-white/10 border border-white/10 text-white hover:bg-white/20 transition-colors",
            socialButtonsBlockButtonText: "text-white",
            dividerLine: "bg-white/10",
            dividerText: "text-white/40",
            formFieldLabel: "text-white/70",
            formFieldInput:
              "bg-white/10 border-white/10 text-white placeholder:text-white/30 focus:border-orange-500",
            formButtonPrimary:
              "bg-orange-500 hover:bg-orange-600 transition-colors",
            footerActionLink: "text-orange-400 hover:text-orange-300",
            identityPreviewText: "text-white",
            identityPreviewEditButton: "text-orange-400",
            alertText: "text-white/80",
            formResendCodeLink: "text-orange-400",
          },
        }}
        redirectUrl="/dashboard"
        signUpUrl="/signup"
      />

      {/* Demo video section */}
      <div className="glass-card p-5 text-center border border-white/5">
        <p className="text-white/50 text-sm mb-3">
          Don&apos;t want to create an account?
        </p>
        <p className="text-white/70 text-sm mb-4">
          Watch this short demo video to understand how Persona AI works.
        </p>
        <a
          href={demoVideoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 text-white text-sm font-medium rounded-lg transition-all duration-200"
        >
          <Play className="w-4 h-4 text-orange-400" />
          Watch Overview Video
        </a>
      </div>

      <p className="text-center text-sm text-white/30">
        New to Persona AI?{" "}
        <Link
          href="/signup"
          className="text-orange-400 hover:text-orange-300 transition-colors"
        >
          Create a free account
        </Link>
      </p>
    </div>
  );
}
