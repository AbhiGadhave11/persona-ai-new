import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { UsageService } from "@/services/usage";
import { personas } from "@/config/personas";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const user = await currentUser();
  const usage = await UsageService.getUsage();

  const firstName = user?.firstName || user?.username || "there";

  return (
    <DashboardClient
      firstName={firstName}
      usage={usage}
      personas={personas}
    />
  );
}
