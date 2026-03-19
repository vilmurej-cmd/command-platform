import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";
import { addDays, setHours, setMinutes, startOfDay, endOfDay } from "date-fns";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { eventId } = await request.json();

  const event = await prisma.event.findFirst({ where: { id: eventId, userId } });
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });

  if (event.isSacred) {
    return NextResponse.json({ error: "Cannot move sacred events" }, { status: 400 });
  }

  const duration = (event.endTime.getTime() - event.startTime.getTime()) / 60000;

  // Find available slots in the next 3 days
  const suggestions = [];
  for (let d = 1; d <= 3; d++) {
    const day = addDays(new Date(), d);
    const dayEvents = await prisma.event.findMany({
      where: {
        userId,
        startTime: { gte: startOfDay(day), lte: endOfDay(day) },
      },
      orderBy: { startTime: "asc" },
    });

    // Check common time slots
    for (const hour of [9, 10, 11, 14, 15, 16]) {
      const slotStart = setMinutes(setHours(day, hour), 0);
      const slotEnd = new Date(slotStart.getTime() + duration * 60000);

      const conflict = dayEvents.some(
        (e) => slotStart < e.endTime && slotEnd > e.startTime
      );

      if (!conflict) {
        suggestions.push({
          date: day.toISOString().split("T")[0],
          startTime: slotStart.toISOString(),
          endTime: slotEnd.toISOString(),
        });
        break; // One suggestion per day
      }
    }
  }

  return NextResponse.json({
    event: { id: event.id, title: event.title },
    suggestions: suggestions.slice(0, 3),
  });
}
