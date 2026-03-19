import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const name = body.name || "friend";
  const industry = body.industry || "other";

  const narratives: Record<string, string> = {
    real_estate: `Good morning, ${name}. Today's a 6 out of 10 on the intensity scale. You've got the Mike Green call at 10 — I've prepped your talking points below. Your son's game is at 5 PM and I've built a hard stop at 4:30 so you can make it. The marketing review at 2 PM is flexible — if the morning runs long, I can move it to Thursday. Your #1 priority today is closing the consulting proposal.`,
    healthcare: `Good morning, ${name}. Today's a 5 out of 10. You have clinic from 9 to 12, then admin in the afternoon. I've blocked your lunch — no meetings during that hour. Your spouse's dinner reservation is at 7, and I've set a hard stop at 6:15 to give you time to get ready. Focus this morning on patient reviews.`,
    default: `Good morning, ${name}. Today's a 6 out of 10 on the intensity scale. I've organized your day to front-load the most important work while protecting your evening commitments. Your top priority is the proposal that's due this week. Jake's game at 5 PM is sacred — I've built a buffer at 4:30 so you won't be rushed. The 2 PM meeting is flexible if the morning runs long.`,
  };

  const narrative = narratives[industry] || narratives.default;

  return NextResponse.json({
    intensity_score: 6,
    top_priority: "Close the consulting proposal for TechCorp",
    narrative,
    meetings: [
      {
        time: "08:00",
        title: "Morning Planning Block",
        context: "Review today's priorities and prep for client calls",
        category: "work",
        isSacred: false,
        isFlexible: false,
      },
      {
        time: "10:00",
        title: "Mike Green — Oak Street Closing",
        context: "Final walkthrough discussion. He's ready to close this week. Bring the revised offer.",
        category: "work",
        isSacred: false,
        isFlexible: false,
      },
      {
        time: "12:00",
        title: "Lunch Break",
        context: "Protected time — recharge for the afternoon",
        category: "personal",
        isSacred: true,
        isFlexible: false,
      },
      {
        time: "14:00",
        title: "Marketing Review with Lisa",
        context: "Review social campaign performance. Open house posts up 3x.",
        category: "work",
        isSacred: false,
        isFlexible: true,
      },
      {
        time: "17:00",
        title: "Jake's Baseball Game",
        context: "Lakeshore Park. Bring the fold-out chairs. He's batting third today.",
        category: "home",
        isSacred: true,
        isFlexible: false,
      },
      {
        time: "19:30",
        title: "Family Dinner",
        context: "Emily mentioned wanting to plan Kevin's dinner Saturday",
        category: "home",
        isSacred: true,
        isFlexible: false,
      },
    ],
    sacred_events: [
      { time: "12:00", title: "Lunch Break", category: "personal" },
      { time: "17:00", title: "Jake's Baseball Game", category: "home" },
      { time: "19:30", title: "Family Dinner", category: "home" },
    ],
    flexible_events: [
      { time: "14:00", title: "Marketing Review with Lisa", suggestion: "Can move to Thursday at 2 PM" },
    ],
    life_balance: { work: 52, home: 30, personal: 18 },
  });
}
