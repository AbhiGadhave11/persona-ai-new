/**
 * UsageService — database-free MVP implementation.
 *
 * All usage data is stored in a secure HTTP-only cookie per user.
 * To migrate to a database, replace ONLY this file's implementation.
 * The service interface (getUsage, increment, canChat) stays the same.
 */

import { cookies } from "next/headers";
import { auth } from "@clerk/nextjs/server";
import { UsageData } from "@/types";

const DAILY_LIMIT = 3;
const COOKIE_PREFIX = "persona_usage_";

function getTodayString(): string {
  return new Date().toISOString().split("T")[0]; // YYYY-MM-DD
}

function getCookieKey(userId: string): string {
  return `${COOKIE_PREFIX}${userId}`;
}

async function getUsage(): Promise<UsageData> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const cookieStore = await cookies();
  const cookieKey = getCookieKey(userId);
  const today = getTodayString();

  const rawValue = cookieStore.get(cookieKey)?.value;

  if (!rawValue) {
    return { count: 0, date: today, limit: DAILY_LIMIT };
  }

  try {
    const parsed = JSON.parse(rawValue) as UsageData;

    // Reset if it's a new day
    if (parsed.date !== today) {
      return { count: 0, date: today, limit: DAILY_LIMIT };
    }

    return { ...parsed, limit: DAILY_LIMIT };
  } catch {
    return { count: 0, date: today, limit: DAILY_LIMIT };
  }
}

async function canChat(): Promise<boolean> {
  const usage = await getUsage();
  return usage.count < usage.limit;
}

/**
 * Increments usage and returns the new cookie value to set.
 * The caller (API route) sets the cookie on the response.
 */
async function increment(): Promise<{ newUsage: UsageData; cookieKey: string }> {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const currentUsage = await getUsage();
  const newUsage: UsageData = {
    ...currentUsage,
    count: currentUsage.count + 1,
  };

  const cookieKey = getCookieKey(userId);

  return { newUsage, cookieKey };
}

export const UsageService = {
  getUsage,
  canChat,
  increment,
  DAILY_LIMIT,
};
