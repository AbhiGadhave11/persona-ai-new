import { auth } from "@clerk/nextjs/server";
import { redirect, notFound } from "next/navigation";
import { getPersonaById } from "@/config/personas";
import { UsageService } from "@/services/usage";
import { ChatInterface } from "@/components/chat/chat-interface";

interface ChatPageProps {
  params: Promise<{ persona: string }>;
}

export default async function ChatPage({ params }: ChatPageProps) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const { persona: personaId } = await params;
  const persona = getPersonaById(personaId);

  if (!persona) {
    notFound();
  }

  const usage = await UsageService.getUsage();
  const canChat = await UsageService.canChat();

  return <ChatInterface persona={persona} usage={usage} canChat={canChat} />;
}

export async function generateMetadata({ params }: ChatPageProps) {
  const { persona: personaId } = await params;
  const persona = getPersonaById(personaId);

  if (!persona) {
    return { title: "Chat — Persona AI" };
  }

  return {
    title: `Chat with ${persona.name} — Persona AI`,
    description: `Have a conversation with AI-powered ${persona.name}`,
  };
}
