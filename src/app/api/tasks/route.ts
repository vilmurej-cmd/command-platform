import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserIdFromRequest, unauthorizedResponse } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const status = searchParams.get("status");

  const where: Record<string, unknown> = { userId };
  if (category) where.category = category;
  if (status === "completed") where.isCompleted = true;
  if (status === "open") where.isCompleted = false;

  const tasks = await prisma.task.findMany({
    where,
    orderBy: [{ urgency: "desc" }, { importance: "desc" }, { createdAt: "desc" }],
  });

  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const userId = getUserIdFromRequest(request);
  if (!userId) return unauthorizedResponse();

  const data = await request.json();

  const task = await prisma.task.create({
    data: {
      userId,
      title: data.title,
      description: data.description,
      category: data.category || "work",
      urgency: data.urgency || 3,
      importance: data.importance || 3,
      durationMin: data.durationMin || 30,
      deadline: data.deadline ? new Date(data.deadline) : null,
      tags: data.tags || [],
    },
  });

  return NextResponse.json(task, { status: 201 });
}
