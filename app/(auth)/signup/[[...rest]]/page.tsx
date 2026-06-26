import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="w-full max-w-md space-y-6">
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-2">
          Create your account
        </h1>
        <p className="text-white/50 text-sm">
          Start chatting with AI personas for free
        </p>
      </div>

      <SignUp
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
          },
        }}
        redirectUrl="/dashboard"
        signInUrl="/login"
      />

      <p className="text-center text-sm text-white/30">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-orange-400 hover:text-orange-300 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
