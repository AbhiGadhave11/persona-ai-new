# Persona AI 🎭

> Chat with famous AI personalities powered by Gemini 2.5 Flash

A production-quality Next.js 15 web application where users can have real conversations with AI personas. Currently featuring **Narendra Modi** with a modular architecture that makes adding new personas trivial.

![Persona AI Preview](https://placeholder.com/preview.png)

---

## ✨ Features

- 🎭 **AI Persona Chat** — Authentic conversations that stay in character
- 🔐 **Clerk Authentication** — Google OAuth, secure and fast
- ⚡ **Gemini 2.5 Flash** — Sub-second AI response times
- 📊 **Daily Usage Limit** — 3 free prompts/day with progress tracking
- 🌙 **Dark Mode UI** — Premium glassmorphism design
- 📱 **Mobile Responsive** — ChatGPT-style layout works on all screens
- ✍️ **Markdown Rendering** — Rich text in AI responses
- 🔌 **Database-Ready** — Clean service layer for easy DB migration

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- A [Clerk](https://clerk.com) account (free)
- A [Google AI Studio](https://aistudio.google.com) account (free)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/persona-ai.git
cd persona-ai

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your keys

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🔑 Environment Variables

Create a `.env.local` file in the project root:

```bash
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/login
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/signup
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Google Gemini
GEMINI_API_KEY=AIza...

# Demo video (shown on login page)
NEXT_PUBLIC_DEMO_VIDEO_URL=https://youtube.com/watch?v=...
```

---

## 🔐 Clerk Setup

1. Go to [dashboard.clerk.com](https://dashboard.clerk.com) and create a new application
2. Enable **Google** as a social login provider
3. Copy your **Publishable Key** and **Secret Key**
4. Set your **Redirect URLs** in Clerk dashboard:
   - Sign-in: `http://localhost:3000/login`
   - Sign-up: `http://localhost:3000/signup`
   - After sign-in: `http://localhost:3000/dashboard`

---

## 🤖 Gemini API Setup

1. Visit [aistudio.google.com](https://aistudio.google.com/app/apikey)
2. Click **Create API Key**
3. Select or create a Google Cloud project
4. Copy the API key to your `.env.local`

> The app uses **Gemini 2.5 Flash** which is available on the free tier with generous daily limits.

---

## 🎭 Adding a New Persona

Open `config/personas.ts` and add to the array — **no other changes needed**:

```typescript
{
  id: "einstein",
  name: "Albert Einstein",
  avatar: "/personas/einstein.png",
  description: "Theoretical physicist who developed the theory of relativity",
  role: "Theoretical Physicist",
  systemPrompt: `You are Albert Einstein. Speak with curiosity, 
    use thought experiments, reference your theories...`,
  accentColor: "#60A5FA",
  bgGradient: "from-blue-500/20 via-white/5 to-purple-600/20",
  tags: ["Science", "Physics", "Innovation"],
}
```

That's it! The persona card and chat route are generated automatically.

---

## 📁 Project Structure

```
persona-ai/
├── app/
│   ├── (auth)/          # Public auth routes (login, signup)
│   ├── (protected)/     # Protected routes (dashboard, chat)
│   ├── api/
│   │   ├── chat/        # POST /api/chat — Gemini integration
│   │   └── usage/       # GET /api/usage — usage tracking
│   ├── layout.tsx       # Root layout with Clerk + React Query
│   └── globals.css      # Design system & CSS variables
│
├── components/
│   ├── chat/            # ChatInterface, MessageBubble, TypingIndicator, ChatInput
│   ├── dashboard/       # DashboardClient, PersonaCard, UsageMeter
│   ├── landing/         # HeroSection, FeaturesSection, HowItWorks, Footer
│   └── layout/          # Navbar
│
├── config/
│   └── personas.ts      # ⭐ Single source of truth for all personas
│
├── services/
│   ├── gemini.ts        # Gemini API wrapper (server-only)
│   └── usage.ts         # UsageService — swap for DB implementation
│
├── lib/
│   ├── validations.ts   # Zod schemas
│   └── query-provider.tsx
│
├── types/index.ts       # TypeScript types
└── utils/index.ts       # Utility functions
```

---

## 🗄️ Database Migration Guide

The app is designed for easy database migration. Only `services/usage.ts` needs to change:

### Current (Cookie-based)
```typescript
// services/usage.ts
export const UsageService = {
  getUsage,   // reads from HTTP-only cookie
  canChat,    // checks count < limit
  increment,  // returns new cookie value
};
```

### After migration (Prisma + PostgreSQL)
```typescript
// services/usage.ts
export const UsageService = {
  async getUsage() {
    const { userId } = await auth();
    return await prisma.usage.findFirst({
      where: { userId, date: today() }
    });
  },
  async canChat() {
    const usage = await this.getUsage();
    return (usage?.count ?? 0) < DAILY_LIMIT;
  },
  async increment() {
    const { userId } = await auth();
    return await prisma.usage.upsert({
      where: { userId_date: { userId, date: today() } },
      update: { count: { increment: 1 } },
      create: { userId, date: today(), count: 1 }
    });
  }
};
```

**The API routes and UI components don't change at all.**

---

## 🚀 Deployment on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add your environment variables in the Vercel dashboard under **Settings → Environment Variables**.

Update Clerk's **Allowed redirect URLs** to include your production domain.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Clerk | Authentication |
| Google Gemini 2.5 Flash | AI engine |
| TanStack Query | Server state |
| Zod | Validation |
| Sonner | Toast notifications |
| React Markdown | Message rendering |

---

## 📝 License

MIT — feel free to use this for your own projects.
