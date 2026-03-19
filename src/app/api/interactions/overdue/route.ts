import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const contacts = await prisma.contact.findMany({
    where: { userId, contactFrequency: { not: null } },
    include: { interactions: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  const now = Date.now();
  const overdue = contacts.filter((contact) => {
    if (!contact.contactFrequency) return false;
    const lastContact = contact.lastContactedAt || contact.createdAt;
    const daysSince = (now - lastContact.getTime()) / (1000 * 60 * 60 * 24);
    return daysSince > contact.contactFrequency;
  });

  return NextResponse.json(
    overdue.map((c) => ({
      id: c.id,
      name: c.name,
      relationship: c.relationship,
      category: c.category,
      lastContactedAt: c.lastContactedAt,
      contactFrequency: c.contactFrequency,
      daysSince: Math.round(
        (now - (c.lastContactedAt || c.createdAt).getTime()) / (1000 * 60 * 60 * 24)
      ),
    }))
  );
}
