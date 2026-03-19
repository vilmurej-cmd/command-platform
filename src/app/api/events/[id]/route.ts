import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { id } = await params;
  const data = await request.json();

  const event = await prisma.event.findFirst({ where: { id, userId } });
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });

  const updated = await prisma.event.update({
    where: { id },
    data: {
      title: data.title ?? event.title,
      description: data.description ?? event.description,
      startTime: data.startTime ? new Date(data.startTime) : event.startTime,
      endTime: data.endTime ? new Date(data.endTime) : event.endTime,
      category: data.category ?? event.category,
      isSacred: data.isSacred ?? event.isSacred,
      isFlexible: data.isFlexible ?? event.isFlexible,
      location: data.location ?? event.location,
      attendees: data.attendees ?? event.attendees,
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { id } = await params;
  const event = await prisma.event.findFirst({ where: { id, userId } });
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });

  await prisma.event.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
