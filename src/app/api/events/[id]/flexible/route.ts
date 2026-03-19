import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { id } = await params;
  const event = await prisma.event.findFirst({ where: { id, userId } });
  if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });

  const updated = await prisma.event.update({
    where: { id },
    data: { isFlexible: !event.isFlexible },
  });

  return NextResponse.json(updated);
}
