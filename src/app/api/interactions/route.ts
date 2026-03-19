import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const interactions = await prisma.interaction.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { contact: { select: { name: true, company: true } } },
  });

  return NextResponse.json(interactions);
}

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const data = await request.json();

  const interaction = await prisma.interaction.create({
    data: {
      userId,
      contactId: data.contactId,
      contactName: data.contactName,
      type: data.type || "call",
      summary: data.summary,
      followUp: data.followUp || false,
      followUpDate: data.followUpDate ? new Date(data.followUpDate) : null,
      followUpNote: data.followUpNote,
      category: data.category || "work",
      duration: data.duration,
      sentiment: data.sentiment,
    },
  });

  // Update contact's lastContactedAt
  if (data.contactId) {
    await prisma.contact.update({
      where: { id: data.contactId },
      data: { lastContactedAt: new Date() },
    });
  }

  return NextResponse.json(interaction, { status: 201 });
}
