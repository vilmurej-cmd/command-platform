import { addDays, addHours, setHours, setMinutes, startOfToday } from "date-fns";

const today = startOfToday();

export interface DemoContact {
  id: string;
  name: string;
  email: string;
  phone: string;
  relationship: "client" | "colleague" | "friend" | "family" | "other";
  category: "work" | "home" | "personal";
  company?: string;
  notes?: string;
  lastContactedAt: string;
  contactFrequency: number;
  importance: number;
}

export interface DemoEvent {
  id: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  category: "work" | "home" | "personal";
  isSacred: boolean;
  isFlexible: boolean;
  location?: string;
  attendees: string[];
}

export interface DemoTask {
  id: string;
  title: string;
  category: "work" | "home" | "personal";
  urgency: number;
  importance: number;
  durationMin: number;
  deadline?: string;
  isCompleted: boolean;
  tags: string[];
}

export interface DemoInteraction {
  id: string;
  contactName: string;
  type: "call" | "meeting" | "email" | "text" | "in_person";
  summary: string;
  followUp: boolean;
  followUpDate?: string;
  category: "work" | "home" | "personal";
  createdAt: string;
}

function dt(dayOffset: number, hour: number, minute = 0): string {
  return setMinutes(setHours(addDays(today, dayOffset), hour), minute).toISOString();
}

export const demoContacts: DemoContact[] = [
  { id: "c1", name: "Mike Green", email: "mike@greenrealty.com", phone: "269-555-0101", relationship: "client", category: "work", company: "Green Realty", notes: "Looking to close on the Oak Street property", lastContactedAt: dt(-2, 10), contactFrequency: 7, importance: 5 },
  { id: "c2", name: "Sarah Chen", email: "sarah@techcorp.com", phone: "269-555-0102", relationship: "client", category: "work", company: "TechCorp", notes: "Interested in commercial space downtown", lastContactedAt: dt(-5, 14), contactFrequency: 14, importance: 4 },
  { id: "c3", name: "Tom Bradley", email: "tom@lakeviewhomes.com", phone: "269-555-0103", relationship: "colleague", category: "work", company: "Lakeview Homes", notes: "Referral partner — sends 2-3 clients per quarter", lastContactedAt: dt(-10, 9), contactFrequency: 14, importance: 4 },
  { id: "c4", name: "Jennifer Walsh", email: "jen.walsh@email.com", phone: "269-555-0104", relationship: "colleague", category: "work", company: "Walsh Legal", notes: "Handles all closing paperwork", lastContactedAt: dt(-3, 16), contactFrequency: 7, importance: 4 },
  { id: "c5", name: "David Park", email: "david@firstnational.com", phone: "269-555-0105", relationship: "colleague", category: "work", company: "First National Bank", notes: "Mortgage officer — fast pre-approvals", lastContactedAt: dt(-8, 11), contactFrequency: 14, importance: 3 },
  { id: "c6", name: "Lisa Moreno", email: "lisa@marketing.co", phone: "269-555-0106", relationship: "colleague", category: "work", company: "Digital Marketing Co", notes: "Manages our social media and listings", lastContactedAt: dt(-4, 13), contactFrequency: 7, importance: 3 },
  { id: "c7", name: "Emily Vilmure", email: "emily@home.com", phone: "269-555-0201", relationship: "family", category: "home", notes: "Wife — reminder: anniversary April 12", lastContactedAt: dt(0, 8), contactFrequency: 1, importance: 5 },
  { id: "c8", name: "Jake", email: "", phone: "", relationship: "family", category: "home", notes: "Son — age 10, plays baseball, has practice Tuesdays and Thursdays", lastContactedAt: dt(0, 7), contactFrequency: 1, importance: 5 },
  { id: "c9", name: "Mom", email: "mom@email.com", phone: "269-555-0203", relationship: "family", category: "home", notes: "Calls every Sunday", lastContactedAt: dt(-6, 15), contactFrequency: 7, importance: 5 },
  { id: "c10", name: "Coach Reynolds", email: "coach@littleleague.org", phone: "269-555-0204", relationship: "other", category: "home", notes: "Jake's baseball coach — games every Saturday", lastContactedAt: dt(-12, 17), contactFrequency: 14, importance: 3 },
  { id: "c11", name: "Kevin Torres", email: "kevin@email.com", phone: "269-555-0205", relationship: "friend", category: "home", notes: "Best friend — haven't hung out in weeks", lastContactedAt: dt(-21, 19), contactFrequency: 14, importance: 4 },
  { id: "c12", name: "Dr. Patel", email: "office@pateldentistry.com", phone: "269-555-0301", relationship: "other", category: "personal", notes: "Dentist — annual checkup due", lastContactedAt: dt(-90, 10), contactFrequency: 180, importance: 2 },
  { id: "c13", name: "Marcus", email: "marcus@gym.com", phone: "269-555-0302", relationship: "friend", category: "personal", notes: "Gym buddy — morning workouts when schedules align", lastContactedAt: dt(-14, 6), contactFrequency: 7, importance: 3 },
  { id: "c14", name: "Alex Rivera", email: "alex@email.com", phone: "269-555-0303", relationship: "friend", category: "personal", notes: "College friend — monthly catch-up calls", lastContactedAt: dt(-25, 20), contactFrequency: 30, importance: 3 },
  { id: "c15", name: "Pastor Williams", email: "pastor@stmarys.org", phone: "269-555-0304", relationship: "other", category: "personal", notes: "Community leader — occasional volunteer events", lastContactedAt: dt(-18, 11), contactFrequency: 30, importance: 2 },
];

export const demoEvents: DemoEvent[] = [
  // Today
  { id: "e1", title: "Morning Planning Block", startTime: dt(0, 8, 0), endTime: dt(0, 8, 30), category: "work", isSacred: false, isFlexible: false, location: "Office", attendees: [] },
  { id: "e2", title: "Mike Green — Oak Street Closing", startTime: dt(0, 10, 0), endTime: dt(0, 11, 0), category: "work", isSacred: false, isFlexible: false, location: "123 Oak Street", attendees: ["mike@greenrealty.com"] },
  { id: "e3", title: "Lunch Break", startTime: dt(0, 12, 0), endTime: dt(0, 13, 0), category: "personal", isSacred: true, isFlexible: false, location: "", attendees: [] },
  { id: "e4", title: "Marketing Review with Lisa", startTime: dt(0, 14, 0), endTime: dt(0, 15, 0), category: "work", isSacred: false, isFlexible: true, location: "Zoom", attendees: ["lisa@marketing.co"] },
  { id: "e5", title: "Jake's Baseball Game", startTime: dt(0, 17, 0), endTime: dt(0, 19, 0), category: "home", isSacred: true, isFlexible: false, location: "Lakeshore Park", attendees: [] },
  { id: "e6", title: "Family Dinner", startTime: dt(0, 19, 30), endTime: dt(0, 20, 30), category: "home", isSacred: true, isFlexible: false, location: "Home", attendees: [] },
  // Tomorrow
  { id: "e7", title: "Gym with Marcus", startTime: dt(1, 6, 30), endTime: dt(1, 7, 30), category: "personal", isSacred: false, isFlexible: true, location: "Anytime Fitness", attendees: ["marcus@gym.com"] },
  { id: "e8", title: "Sarah Chen — Downtown Tour", startTime: dt(1, 10, 0), endTime: dt(1, 12, 0), category: "work", isSacred: false, isFlexible: false, location: "Downtown", attendees: ["sarah@techcorp.com"] },
  { id: "e9", title: "Lunch with Tom Bradley", startTime: dt(1, 12, 30), endTime: dt(1, 13, 30), category: "work", isSacred: false, isFlexible: true, location: "Tony's Diner", attendees: ["tom@lakeviewhomes.com"] },
  { id: "e10", title: "Proposal Writing Block", startTime: dt(1, 14, 0), endTime: dt(1, 16, 0), category: "work", isSacred: false, isFlexible: true, location: "Office", attendees: [] },
  { id: "e11", title: "Jake's Baseball Practice", startTime: dt(1, 17, 0), endTime: dt(1, 18, 30), category: "home", isSacred: true, isFlexible: false, location: "Lakeshore Park", attendees: [] },
  // Day after tomorrow
  { id: "e12", title: "Team Standup", startTime: dt(2, 9, 0), endTime: dt(2, 9, 30), category: "work", isSacred: false, isFlexible: false, location: "Zoom", attendees: ["lisa@marketing.co", "tom@lakeviewhomes.com"] },
  { id: "e13", title: "David Park — Pre-approval Review", startTime: dt(2, 10, 0), endTime: dt(2, 11, 0), category: "work", isSacred: false, isFlexible: true, location: "First National Bank", attendees: ["david@firstnational.com"] },
  { id: "e14", title: "Jennifer Walsh — Closing Paperwork", startTime: dt(2, 13, 0), endTime: dt(2, 14, 0), category: "work", isSacred: false, isFlexible: false, location: "Walsh Legal", attendees: ["jen.walsh@email.com"] },
  { id: "e15", title: "Deep Work Block", startTime: dt(2, 14, 30), endTime: dt(2, 16, 30), category: "work", isSacred: false, isFlexible: true, location: "Office", attendees: [] },
  // Later in week
  { id: "e16", title: "Open House — Maple Ave", startTime: dt(3, 10, 0), endTime: dt(3, 14, 0), category: "work", isSacred: false, isFlexible: false, location: "456 Maple Ave", attendees: [] },
  { id: "e17", title: "Call Mom", startTime: dt(4, 15, 0), endTime: dt(4, 15, 30), category: "home", isSacred: true, isFlexible: false, location: "", attendees: [] },
  { id: "e18", title: "Jake's Saturday Game", startTime: dt(5, 10, 0), endTime: dt(5, 12, 0), category: "home", isSacred: true, isFlexible: false, location: "Lakeshore Park", attendees: [] },
  { id: "e19", title: "Sacred Morning — Personal Time", startTime: dt(5, 8, 0), endTime: dt(5, 10, 0), category: "personal", isSacred: true, isFlexible: false, location: "Home", attendees: [] },
  { id: "e20", title: "Kevin — Catch Up Dinner", startTime: dt(5, 18, 0), endTime: dt(5, 20, 0), category: "home", isSacred: false, isFlexible: true, location: "Barrel House", attendees: [] },
];

export const demoTasks: DemoTask[] = [
  { id: "t1", title: "Close consulting proposal for TechCorp", category: "work", urgency: 5, importance: 5, durationMin: 120, deadline: dt(1, 17), isCompleted: false, tags: ["deal", "priority"] },
  { id: "t2", title: "Update MLS listings with new photos", category: "work", urgency: 3, importance: 3, durationMin: 45, isCompleted: false, tags: ["marketing"] },
  { id: "t3", title: "Send follow-up to Sarah Chen", category: "work", urgency: 4, importance: 4, durationMin: 15, deadline: dt(0, 17), isCompleted: false, tags: ["follow-up"] },
  { id: "t4", title: "Review Q1 marketing spend report", category: "work", urgency: 2, importance: 3, durationMin: 60, deadline: dt(4, 17), isCompleted: false, tags: ["admin"] },
  { id: "t5", title: "Call insurance agent about renewal", category: "personal", urgency: 3, importance: 4, durationMin: 20, deadline: dt(3, 17), isCompleted: false, tags: ["admin"] },
  { id: "t6", title: "Plan Jake's birthday party", category: "home", urgency: 2, importance: 5, durationMin: 60, deadline: dt(10, 17), isCompleted: false, tags: ["family"] },
  { id: "t7", title: "Schedule dentist appointment", category: "personal", urgency: 1, importance: 2, durationMin: 10, isCompleted: false, tags: ["health"] },
  { id: "t8", title: "Prepare market analysis for open house", category: "work", urgency: 4, importance: 4, durationMin: 90, deadline: dt(2, 17), isCompleted: false, tags: ["prep"] },
  { id: "t9", title: "Fix leaking kitchen faucet", category: "home", urgency: 2, importance: 3, durationMin: 45, isCompleted: false, tags: ["house"] },
  { id: "t10", title: "Read 2 chapters of business book", category: "personal", urgency: 1, importance: 3, durationMin: 40, isCompleted: false, tags: ["growth"] },
  { id: "t11", title: "Order new baseball glove for Jake", category: "home", urgency: 3, importance: 4, durationMin: 15, deadline: dt(4, 17), isCompleted: false, tags: ["family"] },
  { id: "t12", title: "Renew real estate license", category: "work", urgency: 5, importance: 5, durationMin: 30, deadline: dt(7, 17), isCompleted: false, tags: ["admin", "urgent"] },
];

export const demoInteractions: DemoInteraction[] = [
  { id: "i1", contactName: "Mike Green", type: "call", summary: "Discussed final walkthrough timeline for Oak Street. He's ready to close this week.", followUp: true, followUpDate: dt(0, 10), category: "work", createdAt: dt(-2, 10) },
  { id: "i2", contactName: "Sarah Chen", type: "email", summary: "Sent list of 5 commercial properties downtown. She's interested in the Main St location.", followUp: true, followUpDate: dt(1, 10), category: "work", createdAt: dt(-5, 14) },
  { id: "i3", contactName: "Lisa Moreno", type: "meeting", summary: "Reviewed social media campaign performance. Open house posts getting 3x engagement.", followUp: false, category: "work", createdAt: dt(-4, 13) },
  { id: "i4", contactName: "Jennifer Walsh", type: "call", summary: "Confirmed closing paperwork ready for Oak Street. Needs signatures by Thursday.", followUp: true, followUpDate: dt(2, 13), category: "work", createdAt: dt(-3, 16) },
  { id: "i5", contactName: "Emily Vilmure", type: "in_person", summary: "Talked about weekend plans — she wants to have Kevin and his wife over for dinner Saturday.", followUp: false, category: "home", createdAt: dt(-1, 20) },
  { id: "i6", contactName: "Mom", type: "call", summary: "Sunday call. She mentioned wanting to visit for Jake's birthday. Check dates.", followUp: true, followUpDate: dt(4, 15), category: "home", createdAt: dt(-6, 15) },
  { id: "i7", contactName: "Tom Bradley", type: "meeting", summary: "Coffee catch-up. He has a new client who might need a commercial space — warm referral incoming.", followUp: true, followUpDate: dt(1, 12, 30), category: "work", createdAt: dt(-10, 9) },
  { id: "i8", contactName: "David Park", type: "email", summary: "Sent pre-approval docs for Sarah Chen's potential purchase. He'll expedite.", followUp: false, category: "work", createdAt: dt(-8, 11) },
  { id: "i9", contactName: "Marcus", type: "text", summary: "Cancelled gym this morning — he's back next week. Need to reschedule.", followUp: false, category: "personal", createdAt: dt(-14, 6) },
  { id: "i10", contactName: "Kevin Torres", type: "text", summary: "Quick text — he's free Saturday evening. Confirmed dinner plans.", followUp: false, category: "home", createdAt: dt(-1, 12) },
];

export const demoBalanceScores = Array.from({ length: 7 }, (_, i) => ({
  date: addDays(today, -(6 - i)).toISOString(),
  workPct: [58, 55, 62, 48, 52, 35, 50][i],
  homePct: [28, 30, 24, 32, 30, 45, 32][i],
  personalPct: [14, 15, 14, 20, 18, 20, 18][i],
}));

export function getTodayEvents() {
  const todayStr = today.toISOString().split("T")[0];
  return demoEvents.filter((e) => e.startTime.startsWith(todayStr));
}

export function getTomorrowEvents() {
  const tomorrowStr = addDays(today, 1).toISOString().split("T")[0];
  return demoEvents.filter((e) => e.startTime.startsWith(tomorrowStr));
}

export function getWeekBalance() {
  const totals = demoBalanceScores.reduce(
    (acc, s) => ({
      work: acc.work + s.workPct,
      home: acc.home + s.homePct,
      personal: acc.personal + s.personalPct,
    }),
    { work: 0, home: 0, personal: 0 }
  );
  const count = demoBalanceScores.length;
  return {
    work: Math.round(totals.work / count),
    home: Math.round(totals.home / count),
    personal: Math.round(totals.personal / count),
  };
}
