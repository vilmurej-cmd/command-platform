import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { startOfDay, endOfDay } from "date-fns";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return unauthorizedResponse();

  const today = new Date();
  const events = await prisma.event.findMany({
    where: {
      userId,
      startTime: { gte: startOfDay(today), lte: endOfDay(today) },
    },
    orderBy: { startTime: "asc" },
  });

  const tasks = await prisma.task.findMany({
    where: { userId, isCompleted: false },
    orderBy: [{ urgency: "desc" }, { importance: "desc" }],
    take: 5,
  });

  const sacredEvents = events.filter((e) => e.isSacred);
  const flexibleEvents = events.filter((e) => e.isFlexible);

  // Calculate today's balance
  let workMin = 0, homeMin = 0, personalMin = 0;
  events.forEach((e) => {
    const dur = (e.endTime.getTime() - e.startTime.getTime()) / 60000;
    if (e.category === "work") workMin += dur;
    else if (e.category === "home") homeMin += dur;
    else personalMin += dur;
  });
  const total = workMin + homeMin + personalMin || 1;

  const intensityScore = Math.min(10, Math.max(1, Math.round(events.length * 1.2)));
  const topPriority = tasks[0]?.title || "Review your schedule";

  // Generate narrative (mock — in production use OpenAI)
  const sacredNames = sacredEvents.map((e) => e.title).join(", ");
  const narrative = `Good morning, ${user.name}. Today's a ${intensityScore} out of 10 on the intensity scale. ` +
    `You have ${events.length} events on your calendar. ` +
    (sacredEvents.length > 0 ? `Your sacred events — ${sacredNames} — are protected. ` : "") +
    (flexibleEvents.length > 0 ? `You have ${flexibleEvents.length} flexible event${flexibleEvents.length > 1 ? "s" : ""} that can move if needed. ` : "") +
    `Your #1 priority today is: ${topPriority}.`;

  const briefing = await prisma.briefing.create({
    data: {
      userId,
      type: "morning",
      date: today,
      intensityScore,
      narrative,
      topPriority,
      events: JSON.parse(JSON.stringify(events)),
      balanceData: {
        work: Math.round((workMin / total) * 100),
        home: Math.round((homeMin / total) * 100),
        personal: Math.round((personalMin / total) * 100),
      },
    },
  });

  return NextResponse.json({
    ...briefing,
    sacred_events: sacredEvents,
    flexible_events: flexibleEvents,
    tasks: tasks.slice(0, 3),
  });
}
