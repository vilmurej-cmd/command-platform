import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { preferences: true },
  });

  if (!user) return unauthorizedResponse();

  const { passwordHash, ...profile } = user;
  return NextResponse.json(profile);
}

export async function PUT(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const data = await request.json();
  const allowedFields = ["name", "industry", "timezone", "workHoursStart", "workHoursEnd", "balanceTarget", "language"];
  const updateData: Record<string, unknown> = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data: updateData,
  });

  const { passwordHash, ...profile } = user;
  return NextResponse.json(profile);
}
