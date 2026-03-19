import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { addDays, setHours, setMinutes, startOfToday, subDays } from "date-fns";

const prisma = new PrismaClient();

function dt(dayOffset: number, hour: number, minute = 0): Date {
  return setMinutes(setHours(addDays(startOfToday(), dayOffset), hour), minute);
}

async function main() {
  console.log("Seeding COMMAND demo data...");

  // Create demo user
  const passwordHash = await bcrypt.hash("Demo123*", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@usecommand.ai" },
    update: {},
    create: {
      email: "demo@usecommand.ai",
      passwordHash,
      name: "Josh",
      industry: "real_estate",
      biggestStress: ["miss_events", "overwhelmed", "prioritize"],
      energyPeak: "morning",
      timezone: "America/Detroit",
      balanceTarget: { work: 50, home: 30, personal: 20 },
    },
  });

  // Create preferences
  await prisma.userPreferences.upsert({
    where: { userId: user.id },
    update: {},
    create: {
      userId: user.id,
      morningBriefingTime: "07:00",
      eveningDebriefTime: "20:00",
      sacredDays: ["saturday_morning", "sunday"],
      communicationStyle: "balanced",
      nudgeSensitivity: "gentle",
    },
  });

  // Contacts
  const contacts = await Promise.all([
    prisma.contact.create({ data: { userId: user.id, name: "Mike Green", email: "mike@greenrealty.com", phone: "269-555-0101", relationship: "client", category: "work", company: "Green Realty", notes: "Looking to close on the Oak Street property", lastContactedAt: dt(-2, 10), contactFrequency: 7, importance: 5 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Sarah Chen", email: "sarah@techcorp.com", phone: "269-555-0102", relationship: "client", category: "work", company: "TechCorp", notes: "Interested in commercial space downtown", lastContactedAt: dt(-5, 14), contactFrequency: 14, importance: 4 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Tom Bradley", email: "tom@lakeviewhomes.com", phone: "269-555-0103", relationship: "colleague", category: "work", company: "Lakeview Homes", notes: "Referral partner", lastContactedAt: dt(-10, 9), contactFrequency: 14, importance: 4 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Jennifer Walsh", email: "jen.walsh@email.com", phone: "269-555-0104", relationship: "colleague", category: "work", company: "Walsh Legal", notes: "Handles closing paperwork", lastContactedAt: dt(-3, 16), contactFrequency: 7, importance: 4 } }),
    prisma.contact.create({ data: { userId: user.id, name: "David Park", email: "david@firstnational.com", phone: "269-555-0105", relationship: "colleague", category: "work", company: "First National Bank", notes: "Mortgage officer", lastContactedAt: dt(-8, 11), contactFrequency: 14, importance: 3 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Lisa Moreno", email: "lisa@marketing.co", phone: "269-555-0106", relationship: "colleague", category: "work", company: "Digital Marketing Co", notes: "Social media manager", lastContactedAt: dt(-4, 13), contactFrequency: 7, importance: 3 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Emily Vilmure", email: "emily@home.com", phone: "269-555-0201", relationship: "family", category: "home", notes: "Wife — anniversary April 12", lastContactedAt: dt(0, 8), contactFrequency: 1, importance: 5 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Jake", relationship: "family", category: "home", notes: "Son, age 10, plays baseball", lastContactedAt: dt(0, 7), contactFrequency: 1, importance: 5 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Mom", email: "mom@email.com", phone: "269-555-0203", relationship: "family", category: "home", notes: "Calls every Sunday", lastContactedAt: dt(-6, 15), contactFrequency: 7, importance: 5 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Kevin Torres", email: "kevin@email.com", phone: "269-555-0205", relationship: "friend", category: "home", notes: "Best friend", lastContactedAt: dt(-21, 19), contactFrequency: 14, importance: 4 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Marcus", email: "marcus@gym.com", phone: "269-555-0302", relationship: "friend", category: "personal", notes: "Gym buddy", lastContactedAt: dt(-14, 6), contactFrequency: 7, importance: 3 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Alex Rivera", email: "alex@email.com", phone: "269-555-0303", relationship: "friend", category: "personal", notes: "College friend", lastContactedAt: dt(-25, 20), contactFrequency: 30, importance: 3 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Dr. Patel", email: "office@pateldentistry.com", phone: "269-555-0301", relationship: "other", category: "personal", notes: "Dentist — annual checkup due", lastContactedAt: dt(-90, 10), contactFrequency: 180, importance: 2 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Coach Reynolds", email: "coach@littleleague.org", phone: "269-555-0204", relationship: "other", category: "home", notes: "Jake's baseball coach", lastContactedAt: dt(-12, 17), contactFrequency: 14, importance: 3 } }),
    prisma.contact.create({ data: { userId: user.id, name: "Pastor Williams", email: "pastor@stmarys.org", phone: "269-555-0304", relationship: "other", category: "personal", notes: "Community leader", lastContactedAt: dt(-18, 11), contactFrequency: 30, importance: 2 } }),
  ]);

  // Events (30 across 2 weeks)
  const events = [
    { title: "Morning Planning Block", startTime: dt(0, 8), endTime: dt(0, 8, 30), category: "work", isSacred: false, isFlexible: false, location: "Office" },
    { title: "Mike Green — Oak Street Closing", startTime: dt(0, 10), endTime: dt(0, 11), category: "work", isSacred: false, isFlexible: false, location: "123 Oak Street", attendees: ["mike@greenrealty.com"] },
    { title: "Lunch Break", startTime: dt(0, 12), endTime: dt(0, 13), category: "personal", isSacred: true, isFlexible: false },
    { title: "Marketing Review with Lisa", startTime: dt(0, 14), endTime: dt(0, 15), category: "work", isSacred: false, isFlexible: true, location: "Zoom", attendees: ["lisa@marketing.co"] },
    { title: "Jake's Baseball Game", startTime: dt(0, 17), endTime: dt(0, 19), category: "home", isSacred: true, isFlexible: false, location: "Lakeshore Park" },
    { title: "Family Dinner", startTime: dt(0, 19, 30), endTime: dt(0, 20, 30), category: "home", isSacred: true, isFlexible: false, location: "Home" },
    { title: "Gym with Marcus", startTime: dt(1, 6, 30), endTime: dt(1, 7, 30), category: "personal", isSacred: false, isFlexible: true, location: "Anytime Fitness" },
    { title: "Sarah Chen — Downtown Tour", startTime: dt(1, 10), endTime: dt(1, 12), category: "work", isSacred: false, isFlexible: false, location: "Downtown" },
    { title: "Lunch with Tom Bradley", startTime: dt(1, 12, 30), endTime: dt(1, 13, 30), category: "work", isSacred: false, isFlexible: true, location: "Tony's Diner" },
    { title: "Proposal Writing Block", startTime: dt(1, 14), endTime: dt(1, 16), category: "work", isSacred: false, isFlexible: true, location: "Office" },
    { title: "Jake's Baseball Practice", startTime: dt(1, 17), endTime: dt(1, 18, 30), category: "home", isSacred: true, isFlexible: false, location: "Lakeshore Park" },
    { title: "Team Standup", startTime: dt(2, 9), endTime: dt(2, 9, 30), category: "work", isSacred: false, isFlexible: false, location: "Zoom" },
    { title: "David Park — Pre-approval Review", startTime: dt(2, 10), endTime: dt(2, 11), category: "work", isSacred: false, isFlexible: true, location: "First National Bank" },
    { title: "Jennifer Walsh — Closing Paperwork", startTime: dt(2, 13), endTime: dt(2, 14), category: "work", isSacred: false, isFlexible: false, location: "Walsh Legal" },
    { title: "Deep Work Block", startTime: dt(2, 14, 30), endTime: dt(2, 16, 30), category: "work", isSacred: false, isFlexible: true, location: "Office" },
    { title: "Open House — Maple Ave", startTime: dt(3, 10), endTime: dt(3, 14), category: "work", isSacred: false, isFlexible: false, location: "456 Maple Ave" },
    { title: "Networking Event", startTime: dt(3, 18), endTime: dt(3, 20), category: "work", isSacred: false, isFlexible: true, location: "Chamber of Commerce" },
    { title: "Call Mom", startTime: dt(4, 15), endTime: dt(4, 15, 30), category: "home", isSacred: true, isFlexible: false },
    { title: "Weekly Planning", startTime: dt(4, 16), endTime: dt(4, 17), category: "work", isSacred: false, isFlexible: false, location: "Office" },
    { title: "Sacred Morning — Personal Time", startTime: dt(5, 8), endTime: dt(5, 10), category: "personal", isSacred: true, isFlexible: false, location: "Home" },
    { title: "Jake's Saturday Game", startTime: dt(5, 10), endTime: dt(5, 12), category: "home", isSacred: true, isFlexible: false, location: "Lakeshore Park" },
    { title: "Kevin — Catch Up Dinner", startTime: dt(5, 18), endTime: dt(5, 20), category: "home", isSacred: false, isFlexible: true, location: "Barrel House" },
    // Week 2
    { title: "Client Follow-up Block", startTime: dt(7, 9), endTime: dt(7, 10, 30), category: "work", isSacred: false, isFlexible: false, location: "Office" },
    { title: "New Listing Photoshoot", startTime: dt(7, 11), endTime: dt(7, 13), category: "work", isSacred: false, isFlexible: false, location: "789 Elm St" },
    { title: "Dentist Appointment", startTime: dt(8, 10), endTime: dt(8, 11), category: "personal", isSacred: true, isFlexible: false, location: "Dr. Patel's Office" },
    { title: "Market Analysis Meeting", startTime: dt(8, 14), endTime: dt(8, 15), category: "work", isSacred: false, isFlexible: true, location: "Office" },
    { title: "Jake's Game — Away", startTime: dt(12, 10), endTime: dt(12, 12), category: "home", isSacred: true, isFlexible: false, location: "Bridgman Park" },
    { title: "Date Night", startTime: dt(12, 19), endTime: dt(12, 22), category: "home", isSacred: true, isFlexible: false, location: "Schu's Grill" },
    { title: "Church", startTime: dt(13, 10), endTime: dt(13, 12), category: "personal", isSacred: true, isFlexible: false, location: "St. Mary's" },
    { title: "Family BBQ", startTime: dt(13, 14), endTime: dt(13, 17), category: "home", isSacred: true, isFlexible: false, location: "Home" },
  ];

  for (const event of events) {
    await prisma.event.create({
      data: {
        userId: user.id,
        ...event,
        attendees: (event as { attendees?: string[] }).attendees || [],
        allDay: false,
      },
    });
  }

  // Tasks
  const tasks = [
    { title: "Close consulting proposal for TechCorp", category: "work", urgency: 5, importance: 5, durationMin: 120, deadline: dt(1, 17), tags: ["deal", "priority"] },
    { title: "Update MLS listings with new photos", category: "work", urgency: 3, importance: 3, durationMin: 45, tags: ["marketing"] },
    { title: "Send follow-up to Sarah Chen", category: "work", urgency: 4, importance: 4, durationMin: 15, deadline: dt(0, 17), tags: ["follow-up"] },
    { title: "Review Q1 marketing spend report", category: "work", urgency: 2, importance: 3, durationMin: 60, deadline: dt(4, 17), tags: ["admin"] },
    { title: "Call insurance agent about renewal", category: "personal", urgency: 3, importance: 4, durationMin: 20, deadline: dt(3, 17), tags: ["admin"] },
    { title: "Plan Jake's birthday party", category: "home", urgency: 2, importance: 5, durationMin: 60, deadline: dt(10, 17), tags: ["family"] },
    { title: "Schedule dentist appointment", category: "personal", urgency: 1, importance: 2, durationMin: 10, tags: ["health"] },
    { title: "Prepare market analysis for open house", category: "work", urgency: 4, importance: 4, durationMin: 90, deadline: dt(2, 17), tags: ["prep"] },
    { title: "Fix leaking kitchen faucet", category: "home", urgency: 2, importance: 3, durationMin: 45, tags: ["house"] },
    { title: "Read 2 chapters of business book", category: "personal", urgency: 1, importance: 3, durationMin: 40, tags: ["growth"] },
    { title: "Order new baseball glove for Jake", category: "home", urgency: 3, importance: 4, durationMin: 15, deadline: dt(4, 17), tags: ["family"] },
    { title: "Renew real estate license", category: "work", urgency: 5, importance: 5, durationMin: 30, deadline: dt(7, 17), tags: ["admin", "urgent"] },
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: {
        userId: user.id,
        ...task,
        deadline: task.deadline || null,
      },
    });
  }

  // Interactions
  const interactionData = [
    { contactName: "Mike Green", type: "call", summary: "Discussed final walkthrough timeline for Oak Street. He's ready to close this week.", followUp: true, followUpDate: dt(0, 10), category: "work", createdAt: dt(-2, 10) },
    { contactName: "Sarah Chen", type: "email", summary: "Sent list of 5 commercial properties downtown. She's interested in the Main St location.", followUp: true, followUpDate: dt(1, 10), category: "work", createdAt: dt(-5, 14) },
    { contactName: "Lisa Moreno", type: "meeting", summary: "Reviewed social media campaign performance. Open house posts getting 3x engagement.", followUp: false, category: "work", createdAt: dt(-4, 13) },
    { contactName: "Jennifer Walsh", type: "call", summary: "Confirmed closing paperwork ready for Oak Street. Needs signatures by Thursday.", followUp: true, followUpDate: dt(2, 13), category: "work", createdAt: dt(-3, 16) },
    { contactName: "Emily Vilmure", type: "in_person", summary: "Talked about weekend plans — she wants to have Kevin and his wife over for dinner Saturday.", followUp: false, category: "home", createdAt: dt(-1, 20) },
    { contactName: "Mom", type: "call", summary: "Sunday call. She mentioned wanting to visit for Jake's birthday. Check dates.", followUp: true, followUpDate: dt(4, 15), category: "home", createdAt: dt(-6, 15) },
    { contactName: "Tom Bradley", type: "meeting", summary: "Coffee catch-up. He has a new client who might need a commercial space — warm referral incoming.", followUp: true, followUpDate: dt(1, 12), category: "work", createdAt: dt(-10, 9) },
    { contactName: "David Park", type: "email", summary: "Sent pre-approval docs for Sarah Chen's potential purchase. He'll expedite.", followUp: false, category: "work", createdAt: dt(-8, 11) },
    { contactName: "Marcus", type: "text", summary: "Cancelled gym this morning — he's back next week.", followUp: false, category: "personal", createdAt: dt(-14, 6) },
    { contactName: "Kevin Torres", type: "text", summary: "Quick text — he's free Saturday evening. Confirmed dinner plans.", followUp: false, category: "home", createdAt: dt(-1, 12) },
  ];

  for (const interaction of interactionData) {
    const contact = contacts.find((c) => c.name === interaction.contactName);
    await prisma.interaction.create({
      data: {
        userId: user.id,
        contactId: contact?.id,
        ...interaction,
        followUpDate: interaction.followUpDate || null,
      },
    });
  }

  // Balance scores (7 days)
  const balanceData = [
    { workPct: 58, homePct: 28, personalPct: 14 },
    { workPct: 55, homePct: 30, personalPct: 15 },
    { workPct: 62, homePct: 24, personalPct: 14 },
    { workPct: 48, homePct: 32, personalPct: 20 },
    { workPct: 52, homePct: 30, personalPct: 18 },
    { workPct: 35, homePct: 45, personalPct: 20 },
    { workPct: 50, homePct: 32, personalPct: 18 },
  ];

  for (let i = 0; i < balanceData.length; i++) {
    const date = subDays(startOfToday(), 6 - i);
    const d = balanceData[i];
    await prisma.balanceScore.upsert({
      where: { userId_date: { userId: user.id, date } },
      update: d,
      create: {
        userId: user.id,
        date,
        workMinutes: Math.round(d.workPct * 5),
        homeMinutes: Math.round(d.homePct * 5),
        personalMin: Math.round(d.personalPct * 5),
        ...d,
        score: Math.round((1 - Math.abs(d.workPct - 50) / 50) * 100),
      },
    });
  }

  // Industry modules
  const modules = [
    { slug: "real_estate", name: "Real Estate", description: "Optimized for agents, brokers, and property managers", systemPrompt: "You are assisting a real estate professional. Understand listing cycles, showing schedules, open house prep, client follow-ups, and closing timelines.", patterns: { peakDays: ["saturday", "sunday"], clientTypes: ["buyer", "seller", "investor"] } },
    { slug: "healthcare", name: "Healthcare", description: "For physicians, nurses, and clinic staff", systemPrompt: "You are assisting a healthcare professional. Prioritize patient care hours, prevent burnout, and respect shift patterns.", patterns: { peakDays: ["weekdays"], burnoutRisk: true } },
    { slug: "freelance", name: "Freelancer", description: "For independent professionals and solopreneurs", systemPrompt: "You are assisting a freelancer. Balance billable and non-billable time, track project deadlines, and protect personal time.", patterns: { peakDays: ["flexible"], billingAware: true } },
    { slug: "sales", name: "Sales", description: "For sales reps, account managers, and BDRs", systemPrompt: "You are assisting a sales professional. Prioritize pipeline activities, prep for prospect meetings, and track follow-ups.", patterns: { peakDays: ["weekdays"], pipelineAware: true } },
    { slug: "legal", name: "Legal", description: "For attorneys, paralegals, and legal staff", systemPrompt: "You are assisting a legal professional. Track billable hours, court dates, filing deadlines, and client consultations.", patterns: { peakDays: ["weekdays"], billableHours: true } },
    { slug: "education", name: "Education", description: "For teachers, professors, and administrators", systemPrompt: "You are assisting an educator. Separate class time, office hours, grading, and personal life.", patterns: { peakDays: ["weekdays"], semesterAware: true } },
    { slug: "small_business", name: "Small Business", description: "For owners wearing every hat", systemPrompt: "You are assisting a small business owner who handles everything. Prioritize revenue-generating activities while protecting personal time.", patterns: { peakDays: ["all"], multiRoleAware: true } },
  ];

  for (const mod of modules) {
    await prisma.industryModule.upsert({
      where: { slug: mod.slug },
      update: mod,
      create: mod,
    });
  }

  console.log("Seed complete! Demo account: demo@usecommand.ai / Demo123*");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
