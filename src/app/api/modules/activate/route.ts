import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { moduleSlug } = await request.json();

  const mod = await prisma.industryModule.findUnique({
    where: { slug: moduleSlug },
  });

  if (!mod) {
    return NextResponse.json({ error: "Module not found" }, { status: 404 });
  }

  await prisma.user.update({
    where: { id: userId },
    data: { industry: moduleSlug },
  });

  return NextResponse.json({ success: true, module: mod });
}
