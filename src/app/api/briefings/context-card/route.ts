import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { contactId, eventId } = await request.json();

  let contactData = null;

  if (contactId) {
    const contact = await prisma.contact.findFirst({
      where: { id: contactId, userId },
      include: {
        interactions: { orderBy: { createdAt: "desc" }, take: 3 },
      },
    });

    if (contact) {
      const lastInteraction = contact.interactions[0];
      contactData = {
        who: {
          name: contact.name,
          role: contact.relationship,
          company: contact.company,
          relationship: contact.relationship,
        },
        last_interaction: lastInteraction?.summary || "No previous interactions logged.",
        their_priority: contact.notes || "Unknown — gather information.",
        your_goal: "Review notes and prepare talking points.",
        quick_facts: [
          contact.company ? `Works at ${contact.company}` : null,
          contact.email ? `Email: ${contact.email}` : null,
          contact.phone ? `Phone: ${contact.phone}` : null,
        ].filter(Boolean),
      };
    }
  }

  if (eventId) {
    const event = await prisma.event.findFirst({
      where: { id: eventId, userId },
    });

    if (event?.contextCard) {
      return NextResponse.json(event.contextCard);
    }
  }

  return NextResponse.json(contactData || { error: "No context available" });
}
