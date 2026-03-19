import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const start = searchParams.get("start");
  const end = searchParams.get("end");
  const category = searchParams.get("category");

  const where: Record<string, unknown> = { userId };
  if (start || end) {
    where.startTime = {};
    if (start) (where.startTime as Record<string, unknown>).gte = new Date(start);
    if (end) (where.startTime as Record<string, unknown>).lte = new Date(end);
  }
  if (category) where.category = category;

  const events = await prisma.event.findMany({
    where,
    orderBy: { startTime: "asc" },
  });

  return NextResponse.json(events);
}

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const data = await request.json();

  const event = await prisma.event.create({
    data: {
      userId,
      title: data.title,
      description: data.description,
      startTime: new Date(data.startTime),
      endTime: new Date(data.endTime),
      allDay: data.allDay || false,
      category: data.category || "work",
      isSacred: data.isSacred || false,
      isFlexible: data.isFlexible ?? true,
      location: data.location,
      attendees: data.attendees || [],
      reminders: data.reminders,
    },
  });

  return NextResponse.json(event, { status: 201 });
}
