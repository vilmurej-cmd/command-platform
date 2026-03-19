import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { subDays, startOfDay, endOfDay } from "date-fns";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const today = new Date();
  const monthAgo = subDays(today, 30);

  const scores = await prisma.balanceScore.findMany({
    where: {
      userId,
      date: { gte: startOfDay(monthAgo), lte: endOfDay(today) },
    },
    orderBy: { date: "asc" },
  });

  if (scores.length === 0) {
    return NextResponse.json({
      days: [],
      average: { work: 50, home: 30, personal: 20 },
      trend: "stable",
    });
  }

  const avg = {
    work: Math.round(scores.reduce((a, s) => a + s.workPct, 0) / scores.length),
    home: Math.round(scores.reduce((a, s) => a + s.homePct, 0) / scores.length),
    personal: Math.round(scores.reduce((a, s) => a + s.personalPct, 0) / scores.length),
  };

  // Simple trend: compare first half to second half
  const mid = Math.floor(scores.length / 2);
  const firstHalf = scores.slice(0, mid);
  const secondHalf = scores.slice(mid);

  const firstWork = firstHalf.reduce((a, s) => a + s.workPct, 0) / (firstHalf.length || 1);
  const secondWork = secondHalf.reduce((a, s) => a + s.workPct, 0) / (secondHalf.length || 1);

  const trend = secondWork > firstWork + 5 ? "increasing_work" : secondWork < firstWork - 5 ? "decreasing_work" : "stable";

  return NextResponse.json({ days: scores, average: avg, trend });
}
