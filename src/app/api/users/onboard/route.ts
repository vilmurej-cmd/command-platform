import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { industry, biggestStress, energyPeak } = await request.json();

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      industry,
      biggestStress: biggestStress || [],
      energyPeak,
    },
  });

  return NextResponse.json({
    id: user.id,
    name: user.name,
    industry: user.industry,
    onboarded: true,
  });
}
