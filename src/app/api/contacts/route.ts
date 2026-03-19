import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const relationship = searchParams.get("relationship");
  const category = searchParams.get("category");

  const where: Record<string, unknown> = { userId };
  if (relationship) where.relationship = relationship;
  if (category) where.category = category;

  const contacts = await prisma.contact.findMany({
    where,
    orderBy: [{ importance: "desc" }, { name: "asc" }],
  });

  return NextResponse.json(contacts);
}

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const data = await request.json();

  const contact = await prisma.contact.create({
    data: {
      userId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      relationship: data.relationship || "other",
      category: data.category || "work",
      company: data.company,
      notes: data.notes,
      contactFrequency: data.contactFrequency,
      importance: data.importance || 3,
    },
  });

  return NextResponse.json(contact, { status: 201 });
}
