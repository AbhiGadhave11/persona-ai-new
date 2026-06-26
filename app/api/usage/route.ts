import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { UsageService } from "@/services/usage";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const usage = await UsageService.getUsage();

    return NextResponse.json({ usage });
  } catch (error) {
    console.error("Usage API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch usage" },
      { status: 500 }
    );
  }
}
