import { NextResponse } from "next/server";

const contextCards: Record<string, object> = {
  "Mike Green": {
    who: { name: "Mike Green", role: "Client", company: "Green Realty", relationship: "Active buyer — 3 months" },
    last_interaction: "Discussed final walkthrough timeline for Oak Street. He's ready to close this week.",
    their_priority: "Closing on Oak Street by Thursday. Concerned about inspection contingency timeline.",
    your_goal: "Confirm closing date, review any outstanding items, get signatures on revised terms.",
    quick_facts: [
      "Pre-approved for $385K, property listed at $372K",
      "Has been house-hunting for 3 months, this is his top pick",
      "Prefers morning meetings, always on time",
    ],
  },
  "Sarah Chen": {
    who: { name: "Sarah Chen", role: "Client", company: "TechCorp", relationship: "Prospective — commercial space" },
    last_interaction: "Sent list of 5 commercial properties downtown. She's interested in the Main St location.",
    their_priority: "Finding 2,000+ sq ft office space downtown for a new satellite office. Budget $4K/mo.",
    your_goal: "Show the downtown properties, gauge interest level, identify dealbreakers early.",
    quick_facts: [
      "VP of Operations at TechCorp, 50+ employee company",
      "Needs space by Q2 — time-sensitive",
      "Referred by Tom Bradley",
    ],
  },
  "Lisa Moreno": {
    who: { name: "Lisa Moreno", role: "Colleague", company: "Digital Marketing Co", relationship: "Vendor — 1 year" },
    last_interaction: "Reviewed social media campaign performance. Open house posts getting 3x engagement.",
    their_priority: "Proving ROI on the social campaigns to justify budget increase.",
    your_goal: "Review campaign metrics, approve next month's content calendar, discuss open house promotion.",
    quick_facts: [
      "Manages your Instagram, Facebook, and listing syndication",
      "Recently proposed video walkthrough service — $200/listing",
      "Always has data ready — come prepared with questions",
    ],
  },
  "Tom Bradley": {
    who: { name: "Tom Bradley", role: "Colleague", company: "Lakeview Homes", relationship: "Referral partner — 2 years" },
    last_interaction: "Coffee catch-up. He has a new client who might need a commercial space — warm referral incoming.",
    their_priority: "Growing his referral network. Values reciprocity — send him leads when you can.",
    your_goal: "Get details on the commercial space referral. Discuss reciprocal referral for the Henderson family.",
    quick_facts: [
      "Sends 2-3 referrals per quarter, expects same in return",
      "Just expanded into lakefront properties",
      "Prefers casual meetings over formal — lunch spots work best",
    ],
  },
  default: {
    who: { name: "Contact", role: "Unknown", relationship: "No prior data" },
    last_interaction: "No previous interactions logged.",
    their_priority: "Unknown — gather information in this meeting.",
    your_goal: "Build rapport and understand their needs.",
    quick_facts: ["First interaction — take notes for future reference"],
  },
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const contactName = body.contact_name || "";

  const card = contextCards[contactName] || contextCards.default;
  return NextResponse.json(card);
}
