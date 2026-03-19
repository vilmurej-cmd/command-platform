import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const name = body.name || "friend";

  return NextResponse.json({
    accomplished: [
      { title: "Mike Green call — closing on track for Thursday", category: "work" },
      { title: "Sent follow-up to Sarah Chen with property comparisons", category: "work" },
      { title: "Marketing review — approved new listing campaign", category: "work" },
      { title: "Made it to Jake's baseball game on time", category: "home" },
      { title: "Family dinner together", category: "home" },
    ],
    moved_forward: [
      { title: "TechCorp consulting proposal", progress: 75, note: "Draft complete, needs final review" },
      { title: "Q1 marketing spend report", progress: 30, note: "Started data gathering" },
    ],
    tomorrow_preview: [
      { time: "06:30", title: "Gym with Marcus", category: "personal" },
      { time: "10:00", title: "Sarah Chen — Downtown Tour", category: "work" },
      { time: "12:30", title: "Lunch with Tom Bradley", category: "work" },
      { time: "14:00", title: "Proposal Writing Block", category: "work" },
      { time: "17:00", title: "Jake's Baseball Practice", category: "home" },
    ],
    tomorrow_flags: [
      "You have a 90-minute gap after lunch — perfect for deep work on the proposal",
    ],
    daily_win: `You made it to Jake's game AND moved the TechCorp proposal to 75%. That's a good day, ${name}.`,
    life_balance_weekly: { work: 51, home: 31, personal: 18 },
    recommendation:
      "You're running 2% above your work target this week. Consider protecting Friday afternoon for something personal.",
    narrative: `Nice work today, ${name}. You handled the Mike Green call, knocked out the marketing review, and still made it to Jake's game with time to spare. The TechCorp proposal is at 75% — tomorrow's writing block should get it across the finish line. Your balance is close to target, just slightly heavy on work. One suggestion: protect Friday afternoon. Tomorrow starts with gym at 6:30. Rest well.`,
  });
}
