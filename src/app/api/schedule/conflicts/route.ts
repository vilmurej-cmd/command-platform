import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { addDays, startOfDay, endOfDay } from "date-fns";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const today = new Date();
  const events = await prisma.event.findMany({
    where: {
      userId,
      startTime: { gte: startOfDay(today), lte: endOfDay(addDays(today, 7)) },
    },
    orderBy: { startTime: "asc" },
  });

  const conflicts: Array<{ event1: string; event2: string; overlap_minutes: number }> = [];

  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      const a = events[i];
      const b = events[j];

      if (a.endTime > b.startTime && a.startTime < b.endTime) {
        const overlapStart = Math.max(a.startTime.getTime(), b.startTime.getTime());
        const overlapEnd = Math.min(a.endTime.getTime(), b.endTime.getTime());
        conflicts.push({
          event1: a.title,
          event2: b.title,
          overlap_minutes: Math.round((overlapEnd - overlapStart) / 60000),
        });
      }
    }
  }

  return NextResponse.json({ conflicts, count: conflicts.length });
}
