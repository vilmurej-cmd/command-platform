import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { startOfDay, endOfDay, addDays } from "date-fns";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return unauthorizedResponse();

  const today = new Date();
  const tomorrow = addDays(today, 1);

  const todayEvents = await prisma.event.findMany({
    where: {
      userId,
      startTime: { gte: startOfDay(today), lte: endOfDay(today) },
    },
    orderBy: { startTime: "asc" },
  });

  const tomorrowEvents = await prisma.event.findMany({
    where: {
      userId,
      startTime: { gte: startOfDay(tomorrow), lte: endOfDay(tomorrow) },
    },
    orderBy: { startTime: "asc" },
  });

  const completedTasks = await prisma.task.findMany({
    where: {
      userId,
      isCompleted: true,
      completedAt: { gte: startOfDay(today) },
    },
  });

  const interactions = await prisma.interaction.findMany({
    where: {
      userId,
      createdAt: { gte: startOfDay(today) },
    },
  });

  const dailyWin = completedTasks.length > 0
    ? `You completed ${completedTasks.length} task${completedTasks.length > 1 ? "s" : ""} today. Well done, ${user.name}.`
    : `You showed up today, ${user.name}. That matters.`;

  const narrative = `Good evening, ${user.name}. ` +
    `You had ${todayEvents.length} events and logged ${interactions.length} interaction${interactions.length !== 1 ? "s" : ""}. ` +
    (completedTasks.length > 0 ? `You completed ${completedTasks.length} task${completedTasks.length > 1 ? "s" : ""}. ` : "") +
    `Tomorrow you have ${tomorrowEvents.length} events on the schedule. ` +
    `Rest well — your morning briefing arrives at 7 AM.`;

  const briefing = await prisma.briefing.create({
    data: {
      userId,
      type: "evening",
      date: today,
      narrative,
      dailyWin,
      events: JSON.parse(JSON.stringify(tomorrowEvents)),
    },
  });

  return NextResponse.json({
    ...briefing,
    accomplished: completedTasks,
    interactions_today: interactions,
    tomorrow_preview: tomorrowEvents,
  });
}
