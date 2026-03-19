import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { startOfDay, endOfDay } from "date-fns";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const today = new Date();
  const events = await prisma.event.findMany({
    where: {
      userId,
      startTime: { gte: startOfDay(today), lte: endOfDay(today) },
    },
  });

  let workMin = 0, homeMin = 0, personalMin = 0;
  events.forEach((e) => {
    const dur = (e.endTime.getTime() - e.startTime.getTime()) / 60000;
    if (e.category === "work") workMin += dur;
    else if (e.category === "home") homeMin += dur;
    else personalMin += dur;
  });

  const total = workMin + homeMin + personalMin || 1;

  return NextResponse.json({
    date: today.toISOString().split("T")[0],
    workMinutes: Math.round(workMin),
    homeMinutes: Math.round(homeMin),
    personalMinutes: Math.round(personalMin),
    workPct: Math.round((workMin / total) * 100),
    homePct: Math.round((homeMin / total) * 100),
    personalPct: Math.round((personalMin / total) * 100),
  });
}
