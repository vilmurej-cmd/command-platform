import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { subDays, startOfDay, endOfDay } from "date-fns";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const today = new Date();
  const weekAgo = subDays(today, 7);

  const scores = await prisma.balanceScore.findMany({
    where: {
      userId,
      date: { gte: startOfDay(weekAgo), lte: endOfDay(today) },
    },
    orderBy: { date: "asc" },
  });

  if (scores.length === 0) {
    return NextResponse.json({
      days: [],
      average: { work: 50, home: 30, personal: 20 },
    });
  }

  const avg = {
    work: Math.round(scores.reduce((a, s) => a + s.workPct, 0) / scores.length),
    home: Math.round(scores.reduce((a, s) => a + s.homePct, 0) / scores.length),
    personal: Math.round(scores.reduce((a, s) => a + s.personalPct, 0) / scores.length),
  };

  return NextResponse.json({ days: scores, average: avg });
}
