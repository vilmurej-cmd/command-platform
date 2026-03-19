import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { startOfDay, endOfDay } from "date-fns";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const now = new Date();

  // Get remaining events and tasks for today
  const events = await prisma.event.findMany({
    where: {
      userId,
      startTime: { gte: now, lte: endOfDay(now) },
    },
    orderBy: { startTime: "asc" },
  });

  const tasks = await prisma.task.findMany({
    where: { userId, isCompleted: false },
    orderBy: [{ urgency: "desc" }, { importance: "desc" }],
  });

  const sacredEvents = events.filter((e) => e.isSacred);
  const flexibleEvents = events.filter((e) => e.isFlexible);

  return NextResponse.json({
    remaining_events: events.length,
    sacred_protected: sacredEvents.length,
    flexible_movable: flexibleEvents.length,
    suggested_order: [
      ...sacredEvents.map((e) => ({ type: "sacred_event", title: e.title, time: e.startTime })),
      ...tasks.slice(0, 3).map((t) => ({ type: "task", title: t.title, urgency: t.urgency })),
      ...flexibleEvents.map((e) => ({ type: "flexible_event", title: e.title, time: e.startTime })),
    ],
    recommendation: flexibleEvents.length > 0
      ? `You have ${flexibleEvents.length} flexible event(s) that can move if you need more time for high-priority tasks.`
      : "All remaining events are fixed. Focus on your top task between meetings.",
  });
}
