import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { startOfDay, endOfDay, subDays } from "date-fns";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, industry: true, balanceTarget: true },
  });

  if (!user) return unauthorizedResponse();

  const today = new Date();

  const [events, tasks, recentInteractions, weeklyScores] = await Promise.all([
    prisma.event.findMany({
      where: { userId, startTime: { gte: startOfDay(today), lte: endOfDay(today) } },
      orderBy: { startTime: "asc" },
    }),
    prisma.task.findMany({
      where: { userId, isCompleted: false },
      orderBy: [{ urgency: "desc" }, { importance: "desc" }],
      take: 6,
    }),
    prisma.interaction.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.balanceScore.findMany({
      where: {
        userId,
        date: { gte: startOfDay(subDays(today, 7)), lte: endOfDay(today) },
      },
      orderBy: { date: "asc" },
    }),
  ]);

  // Calculate today's balance
  let workMin = 0, homeMin = 0, personalMin = 0;
  events.forEach((e) => {
    const dur = (e.endTime.getTime() - e.startTime.getTime()) / 60000;
    if (e.category === "work") workMin += dur;
    else if (e.category === "home") homeMin += dur;
    else personalMin += dur;
  });
  const total = workMin + homeMin + personalMin || 1;

  return NextResponse.json({
    user: { name: user.name, industry: user.industry },
    today: {
      events,
      tasks,
      balance: {
        work: Math.round((workMin / total) * 100),
        home: Math.round((homeMin / total) * 100),
        personal: Math.round((personalMin / total) * 100),
      },
      intensityScore: Math.min(10, Math.max(1, Math.round(events.length * 1.2))),
    },
    weekly: {
      scores: weeklyScores,
      average: weeklyScores.length > 0
        ? {
          work: Math.round(weeklyScores.reduce((a, s) => a + s.workPct, 0) / weeklyScores.length),
          home: Math.round(weeklyScores.reduce((a, s) => a + s.homePct, 0) / weeklyScores.length),
          personal: Math.round(weeklyScores.reduce((a, s) => a + s.personalPct, 0) / weeklyScores.length),
        }
        : { work: 50, home: 30, personal: 20 },
    },
    recentInteractions,
  });
}
