import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { chatRequestSchema } from "@/lib/validations";
import { getPersonaOrThrow } from "@/config/personas";
import { geminiService } from "@/services/gemini";
import { UsageService } from "@/services/usage";

export async function POST(req: NextRequest) {
  try {
    // Auth check
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Usage check
    const canChat = await UsageService.canChat();
    if (!canChat) {
      return NextResponse.json(
        { error: "Daily limit reached. Please come back tomorrow." },
        { status: 429 }
      );
    }

    // Parse & validate body
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { personaId, message, history } = parsed.data;

    // Get persona (throws if not found)
    const persona = getPersonaOrThrow(personaId);

    // Generate AI response
    const aiResponse = await geminiService.generatePersonaResponse(
      persona.systemPrompt,
      message,
      history
    );

    // Increment usage and get new cookie value
    const { newUsage, cookieKey } = await UsageService.increment();

    // Build response and set cookie
    const response = NextResponse.json({
      message: aiResponse,
      usage: newUsage,
    });

    // Set secure HTTP-only cookie for usage tracking
    response.cookies.set(cookieKey, JSON.stringify(newUsage), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 2, // 2 days — will reset via date check
    });

    return response;
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof Error && error.message.includes("not found")) {
      return NextResponse.json({ error: "Persona not found" }, { status: 404 });
    }

    return NextResponse.json(
      { error: "Failed to generate response. Please try again." },
      { status: 500 }
    );
  }
}
