import { NextResponse } from "next/server";

const responses: Record<string, string> = {
  "move": "Done. I moved your marketing review to Thursday at 2 PM. Your afternoon is now open — want me to use that time for the TechCorp proposal work?",
  "next": "Your highest-impact action right now is preparing for the Mike Green call at 10. I've pulled up the context — he wants to discuss the Oak Street closing timeline. After that, you've got 90 minutes of deep work before lunch.",
  "block": "Blocked. Saturday 8 AM - 12 PM is now sacred personal time. No meetings can be scheduled over it. Enjoy the morning.",
  "balance": "This week you're at 52% work, 30% home, 18% personal. That's close to your target of 50/30/20. You're running slightly heavy on work — I'd suggest protecting Friday afternoon to bring it into balance.",
  "stress": "I hear you. Let me take a look at what can move. Your 2 PM marketing review is flexible — I can push it to Thursday. That gives you a 3-hour block this afternoon for deep work. Want me to make that change?",
  "help": "Here's what I can help with: move meetings, block sacred time, check your balance, prepare context cards, log interactions, or just think through your day. What do you need?",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("move") || lower.includes("reschedule")) return responses.move;
  if (lower.includes("next") || lower.includes("should i do") || lower.includes("priority")) return responses.next;
  if (lower.includes("block") || lower.includes("protect") || lower.includes("sacred")) return responses.block;
  if (lower.includes("balance") || lower.includes("how am i") || lower.includes("week")) return responses.balance;
  if (lower.includes("stress") || lower.includes("overwhelm") || lower.includes("too much") || lower.includes("busy")) return responses.stress;
  if (lower.includes("help") || lower.includes("what can")) return responses.help;

  return `I understand. Let me think about that in the context of your current schedule. You've got ${Math.floor(Math.random() * 3) + 2} events remaining today, and your balance is trending well. Is there a specific action you'd like me to take, or would you like me to suggest what to focus on next?`;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const message = body.message || "";

  // Simulate AI thinking time
  await new Promise((r) => setTimeout(r, 500 + Math.random() * 500));

  return NextResponse.json({
    response: getResponse(message),
    actions: [],
  });
}
