import type { Lead, Customer, Deal, Task, Meeting, Activity, AIInsight, Notification, RevenueData, FunnelData, TeamMember } from "./types";

export const currentUser = {
  id: "u1",
  name: "Alex Morgan",
  email: "alex@pipelineiq.ai",
  avatar: "",
  role: "admin" as const,
  department: "Sales",
};

export const teamMembers: TeamMember[] = [
  { id: "u1", name: "Alex Morgan", email: "alex@pipelineiq.ai", role: "admin", deals: 24, revenue: 485000, winRate: 72 },
  { id: "u2", name: "Sarah Chen", email: "sarah@pipelineiq.ai", role: "manager", deals: 19, revenue: 392000, winRate: 68 },
  { id: "u3", name: "Marcus Johnson", email: "marcus@pipelineiq.ai", role: "sales_rep", deals: 15, revenue: 298000, winRate: 61 },
  { id: "u4", name: "Priya Patel", email: "priya@pipelineiq.ai", role: "sales_rep", deals: 21, revenue: 445000, winRate: 75 },
  { id: "u5", name: "Tom Wallace", email: "tom@pipelineiq.ai", role: "sales_rep", deals: 12, revenue: 225000, winRate: 55 },
];

export const leads: Lead[] = [
  { id: "l1", name: "Jennifer Walsh", email: "jennifer@techcorp.io", phone: "+1 555-0101", company: "TechCorp Inc", position: "CTO", status: "qualified", priority: "high", source: "LinkedIn", aiScore: 87, value: 85000, tags: ["enterprise", "saas"], assignedTo: "u1", notes: "Very interested in AI features", createdAt: "2024-01-15T09:00:00Z", lastActivity: "2024-01-20T14:30:00Z", nextFollowUp: "2024-01-25T10:00:00Z" },
  { id: "l2", name: "Robert Kim", email: "robert@growthly.co", phone: "+1 555-0102", company: "Growthly", position: "VP Sales", status: "new", priority: "urgent", source: "Referral", aiScore: 92, value: 120000, tags: ["hot", "enterprise"], assignedTo: "u2", notes: "Referred by TechCorp", createdAt: "2024-01-16T10:00:00Z", lastActivity: "2024-01-16T10:00:00Z", nextFollowUp: "2024-01-17T09:00:00Z" },
  { id: "l3", name: "Emma Thompson", email: "emma@scalex.io", phone: "+1 555-0103", company: "ScaleX", position: "CEO", status: "contacted", priority: "high", source: "Website", aiScore: 74, value: 65000, tags: ["startup"], assignedTo: "u3", notes: "Demo scheduled for next week", createdAt: "2024-01-14T08:00:00Z", lastActivity: "2024-01-19T11:00:00Z", nextFollowUp: "2024-01-22T15:00:00Z" },
  { id: "l4", name: "David Park", email: "david@nexusai.com", phone: "+1 555-0104", company: "NexusAI", position: "Head of Ops", status: "qualified", priority: "medium", source: "Cold Email", aiScore: 68, value: 42000, tags: ["ai", "mid-market"], assignedTo: "u4", notes: "Budget approved for Q1", createdAt: "2024-01-10T12:00:00Z", lastActivity: "2024-01-18T16:00:00Z" },
  { id: "l5", name: "Lisa Chen", email: "lisa@cloudbase.io", phone: "+1 555-0105", company: "CloudBase", position: "CISO", status: "new", priority: "medium", source: "Event", aiScore: 55, value: 38000, tags: ["security"], assignedTo: "u2", notes: "Met at SaaStr conference", createdAt: "2024-01-17T14:00:00Z", lastActivity: "2024-01-17T14:00:00Z" },
  { id: "l6", name: "James Rivera", email: "james@dataflow.io", phone: "+1 555-0106", company: "DataFlow", position: "Director of Sales", status: "unqualified", priority: "low", source: "LinkedIn", aiScore: 32, value: 15000, tags: [], assignedTo: "u5", notes: "Budget too small", createdAt: "2024-01-08T09:00:00Z", lastActivity: "2024-01-15T10:00:00Z" },
  { id: "l7", name: "Anna Kowalski", email: "anna@ventures.vc", phone: "+1 555-0107", company: "Ventures VC", position: "Partner", status: "contacted", priority: "high", source: "LinkedIn", aiScore: 81, value: 200000, tags: ["vip", "enterprise"], assignedTo: "u1", notes: "Looking for portfolio-wide CRM", createdAt: "2024-01-12T11:00:00Z", lastActivity: "2024-01-20T09:00:00Z", nextFollowUp: "2024-01-23T14:00:00Z" },
  { id: "l8", name: "Michael Foster", email: "michael@buildco.com", phone: "+1 555-0108", company: "BuildCo", position: "COO", status: "converted", priority: "high", source: "Referral", aiScore: 95, value: 95000, tags: ["converted"], assignedTo: "u4", notes: "Converted to customer", createdAt: "2024-01-05T08:00:00Z", lastActivity: "2024-01-18T15:00:00Z" },
];

export const customers: Customer[] = [
  { id: "c1", name: "Sophia Martinez", email: "sophia@infinityscale.com", phone: "+1 555-0201", company: "InfinityScale", position: "CEO", status: "active", revenue: 120000, deals: 3, lastContact: "2024-01-20T10:00:00Z", tags: ["enterprise", "vip"], assignedTo: "u1", industry: "Technology", website: "https://infinityscale.com", createdAt: "2023-06-15T09:00:00Z" },
  { id: "c2", name: "Nathan Brooks", email: "nathan@cloudpeak.io", phone: "+1 555-0202", company: "CloudPeak", position: "CTO", status: "active", revenue: 85000, deals: 2, lastContact: "2024-01-19T14:00:00Z", tags: ["saas", "cloud"], assignedTo: "u2", industry: "Cloud Computing", website: "https://cloudpeak.io", createdAt: "2023-08-20T09:00:00Z" },
  { id: "c3", name: "Olivia Zhang", email: "olivia@marketwave.co", phone: "+1 555-0203", company: "MarketWave", position: "VP Marketing", status: "active", revenue: 62000, deals: 1, lastContact: "2024-01-18T11:00:00Z", tags: ["marketing"], assignedTo: "u3", industry: "Marketing", createdAt: "2023-09-10T09:00:00Z" },
  { id: "c4", name: "Daniel Cooper", email: "daniel@prismatic.ai", phone: "+1 555-0204", company: "Prismatic AI", position: "Founder", status: "active", revenue: 240000, deals: 5, lastContact: "2024-01-21T09:00:00Z", tags: ["ai", "enterprise", "vip"], assignedTo: "u1", industry: "AI/ML", createdAt: "2023-04-01T09:00:00Z" },
  { id: "c5", name: "Rachel Green", email: "rachel@swiftops.io", phone: "+1 555-0205", company: "SwiftOps", position: "Head of Product", status: "inactive", revenue: 28000, deals: 1, lastContact: "2023-11-15T10:00:00Z", tags: ["product"], assignedTo: "u5", industry: "DevOps", createdAt: "2023-05-20T09:00:00Z" },
  { id: "c6", name: "Kevin Wu", email: "kevin@orbitdata.com", phone: "+1 555-0206", company: "OrbitData", position: "Data Director", status: "active", revenue: 155000, deals: 4, lastContact: "2024-01-20T16:00:00Z", tags: ["data", "analytics"], assignedTo: "u4", industry: "Data Analytics", createdAt: "2023-07-08T09:00:00Z" },
];

export const deals: Deal[] = [
  { id: "d1", title: "InfinityScale Enterprise License", customerId: "c1", customerName: "InfinityScale", value: 120000, stage: "negotiation", probability: 80, expectedClose: "2024-01-31", assignedTo: "u1", priority: "urgent", tags: ["enterprise"], notes: "Final pricing discussion", createdAt: "2024-01-01T09:00:00Z", updatedAt: "2024-01-20T14:00:00Z" },
  { id: "d2", title: "CloudPeak Annual Plan", customerId: "c2", customerName: "CloudPeak", value: 85000, stage: "proposal", probability: 65, expectedClose: "2024-02-15", assignedTo: "u2", priority: "high", tags: ["saas"], notes: "Proposal sent, awaiting review", createdAt: "2024-01-05T09:00:00Z", updatedAt: "2024-01-19T11:00:00Z" },
  { id: "d3", title: "Prismatic AI Platform", customerId: "c4", customerName: "Prismatic AI", value: 240000, stage: "closed_won", probability: 100, expectedClose: "2024-01-15", assignedTo: "u1", priority: "urgent", tags: ["ai", "enterprise"], notes: "Closed!", createdAt: "2023-12-01T09:00:00Z", updatedAt: "2024-01-15T10:00:00Z" },
  { id: "d4", title: "OrbitData Analytics Suite", customerId: "c6", customerName: "OrbitData", value: 65000, stage: "qualification", probability: 40, expectedClose: "2024-03-01", assignedTo: "u4", priority: "medium", tags: ["analytics"], notes: "Needs approval from board", createdAt: "2024-01-10T09:00:00Z", updatedAt: "2024-01-18T16:00:00Z" },
  { id: "d5", title: "TechCorp CRM Migration", customerId: "c1", customerName: "TechCorp Inc", value: 48000, stage: "prospecting", probability: 20, expectedClose: "2024-04-01", assignedTo: "u3", priority: "low", tags: ["migration"], notes: "Early stage discovery", createdAt: "2024-01-18T09:00:00Z", updatedAt: "2024-01-18T09:00:00Z" },
  { id: "d6", title: "MarketWave Growth Package", customerId: "c3", customerName: "MarketWave", value: 38000, stage: "closed_lost", probability: 0, expectedClose: "2024-01-10", assignedTo: "u3", priority: "low", tags: [], notes: "Lost to competitor", createdAt: "2023-12-15T09:00:00Z", updatedAt: "2024-01-10T10:00:00Z" },
  { id: "d7", title: "SwiftOps DevTools Bundle", customerId: "c5", customerName: "SwiftOps", value: 22000, stage: "prospecting", probability: 15, expectedClose: "2024-03-15", assignedTo: "u5", priority: "low", tags: ["devops"], notes: "Re-engaging after 3 months", createdAt: "2024-01-17T09:00:00Z", updatedAt: "2024-01-17T09:00:00Z" },
  { id: "d8", title: "Growthly Sales Intelligence", customerId: "c2", customerName: "Growthly", value: 95000, stage: "qualification", probability: 55, expectedClose: "2024-02-28", assignedTo: "u2", priority: "high", tags: ["hot"], notes: "Strong champion inside", createdAt: "2024-01-16T09:00:00Z", updatedAt: "2024-01-20T15:00:00Z" },
];

export const tasks: Task[] = [
  { id: "t1", title: "Send proposal to InfinityScale", description: "Include custom pricing for enterprise tier", status: "todo", priority: "urgent", assignedTo: "u1", dueDate: "2024-01-22", relatedTo: { type: "deal", id: "d1", name: "InfinityScale Enterprise" }, tags: ["proposal"], createdAt: "2024-01-20T09:00:00Z" },
  { id: "t2", title: "Follow up with Robert Kim", description: "Discuss technical requirements", status: "in_progress", priority: "high", assignedTo: "u2", dueDate: "2024-01-21", relatedTo: { type: "lead", id: "l2", name: "Robert Kim" }, tags: ["follow-up"], createdAt: "2024-01-19T09:00:00Z" },
  { id: "t3", title: "Prepare Q1 sales report", description: "Include pipeline analysis and forecasts", status: "in_progress", priority: "high", assignedTo: "u1", dueDate: "2024-01-25", tags: ["reporting"], createdAt: "2024-01-18T09:00:00Z" },
  { id: "t4", title: "Demo with Emma Thompson", description: "Product demo + Q&A session", status: "todo", priority: "high", assignedTo: "u3", dueDate: "2024-01-23", relatedTo: { type: "lead", id: "l3", name: "Emma Thompson" }, tags: ["demo"], createdAt: "2024-01-20T10:00:00Z" },
  { id: "t5", title: "Update CRM data for Q4", description: "Archive old records and update statuses", status: "review", priority: "medium", assignedTo: "u5", dueDate: "2024-01-24", tags: ["admin"], createdAt: "2024-01-15T09:00:00Z" },
  { id: "t6", title: "Onboarding call - Prismatic AI", description: "Welcome call and setup walkthrough", status: "done", priority: "high", assignedTo: "u1", dueDate: "2024-01-16", relatedTo: { type: "customer", id: "c4", name: "Prismatic AI" }, tags: ["onboarding"], createdAt: "2024-01-14T09:00:00Z" },
];

export const meetings: Meeting[] = [
  { id: "m1", title: "InfinityScale Final Negotiation", description: "Close the enterprise deal", attendees: ["u1", "u2"], date: "2024-01-22", startTime: "14:00", endTime: "15:00", type: "video", status: "scheduled", relatedTo: { type: "deal", id: "d1", name: "InfinityScale Enterprise" }, meetingLink: "https://meet.google.com/abc-defg-hij", createdAt: "2024-01-20T09:00:00Z" },
  { id: "m2", title: "ScaleX Product Demo", description: "Full platform walkthrough for ScaleX team", attendees: ["u3"], date: "2024-01-23", startTime: "10:00", endTime: "11:30", type: "video", status: "scheduled", relatedTo: { type: "lead", id: "l3", name: "Emma Thompson" }, createdAt: "2024-01-19T09:00:00Z" },
  { id: "m3", title: "Q1 Sales Team Kickoff", description: "Review targets and pipeline", attendees: ["u1", "u2", "u3", "u4", "u5"], date: "2024-01-24", startTime: "09:00", endTime: "10:30", type: "in_person", status: "scheduled", createdAt: "2024-01-18T09:00:00Z" },
  { id: "m4", title: "Prismatic AI Onboarding", description: "Account setup and training", attendees: ["u1"], date: "2024-01-16", startTime: "11:00", endTime: "12:00", type: "video", status: "completed", relatedTo: { type: "customer", id: "c4", name: "Prismatic AI" }, notes: "Great session, all features covered", createdAt: "2024-01-14T09:00:00Z" },
];

export const activities: Activity[] = [
  { id: "a1", type: "deal_updated", description: "InfinityScale deal moved to Negotiation stage", user: "Alex Morgan", relatedTo: "InfinityScale", createdAt: "2024-01-20T14:30:00Z" },
  { id: "a2", type: "lead_created", description: "New lead Robert Kim added from referral", user: "Sarah Chen", relatedTo: "Robert Kim", createdAt: "2024-01-20T10:00:00Z" },
  { id: "a3", type: "meeting", description: "Completed onboarding call with Prismatic AI", user: "Alex Morgan", relatedTo: "Prismatic AI", createdAt: "2024-01-16T12:00:00Z" },
  { id: "a4", type: "email", description: "Sent proposal to CloudPeak team", user: "Sarah Chen", relatedTo: "CloudPeak", createdAt: "2024-01-19T11:00:00Z" },
  { id: "a5", type: "call", description: "Discovery call with Anna Kowalski at Ventures VC", user: "Alex Morgan", relatedTo: "Ventures VC", createdAt: "2024-01-19T09:30:00Z" },
  { id: "a6", type: "task_completed", description: "Completed Q4 data cleanup task", user: "Tom Wallace", relatedTo: "Internal", createdAt: "2024-01-18T17:00:00Z" },
  { id: "a7", type: "note", description: "Added note: Budget confirmed for Growthly deal", user: "Sarah Chen", relatedTo: "Growthly", createdAt: "2024-01-20T15:00:00Z" },
  { id: "a8", type: "deal_updated", description: "Prismatic AI deal marked as Closed Won — $240K", user: "Alex Morgan", relatedTo: "Prismatic AI", createdAt: "2024-01-15T10:00:00Z" },
];

export const revenueData: RevenueData[] = [
  { month: "Jul", revenue: 285000, target: 300000, deals: 12 },
  { month: "Aug", revenue: 320000, target: 300000, deals: 15 },
  { month: "Sep", revenue: 298000, target: 320000, deals: 13 },
  { month: "Oct", revenue: 410000, target: 350000, deals: 18 },
  { month: "Nov", revenue: 385000, target: 380000, deals: 16 },
  { month: "Dec", revenue: 520000, target: 420000, deals: 22 },
  { month: "Jan", revenue: 488000, target: 450000, deals: 20 },
];

export const funnelData: FunnelData[] = [
  { stage: "Prospecting", count: 48, value: 1200000 },
  { stage: "Qualification", count: 32, value: 890000 },
  { stage: "Proposal", count: 20, value: 620000 },
  { stage: "Negotiation", count: 12, value: 380000 },
  { stage: "Closed Won", count: 8, value: 245000 },
];

export const aiInsights: AIInsight[] = [
  { id: "ai1", type: "follow_up", title: "Follow up with Robert Kim", description: "High-value lead with 92 AI score hasn't been contacted in 24h. Risk of going cold.", priority: "urgent", relatedTo: "Robert Kim", action: "Send follow-up email", confidence: 94 },
  { id: "ai2", type: "opportunity", title: "Upsell opportunity at InfinityScale", description: "InfinityScale is using 87% of their current plan capacity. Now is the right time to pitch the Enterprise tier.", priority: "high", relatedTo: "InfinityScale", action: "Schedule upgrade call", confidence: 82 },
  { id: "ai3", type: "risk", title: "CloudPeak deal at risk", description: "No activity for 5 days on a proposal-stage deal. Win probability dropping.", priority: "high", relatedTo: "CloudPeak Annual Plan", action: "Re-engage champion", confidence: 78 },
  { id: "ai4", type: "forecast", title: "Q1 revenue forecast: $1.82M", description: "Based on current pipeline velocity, you're on track to exceed Q1 target by 14%.", priority: "medium", confidence: 87 },
];

export const notifications: Notification[] = [
  { id: "n1", type: "success", title: "Deal Closed!", message: "Prismatic AI deal worth $240K has been closed won.", read: false, createdAt: "2024-01-15T10:00:00Z", link: "/dashboard/pipeline" },
  { id: "n2", type: "warning", title: "Follow-up overdue", message: "Robert Kim follow-up was due 2 hours ago.", read: false, createdAt: "2024-01-20T12:00:00Z", link: "/dashboard/leads" },
  { id: "n3", type: "info", title: "Meeting in 30 minutes", message: "InfinityScale Final Negotiation starts at 14:00.", read: false, createdAt: "2024-01-22T13:30:00Z", link: "/dashboard/meetings" },
  { id: "n4", type: "info", title: "New lead assigned", message: "Anna Kowalski from Ventures VC has been assigned to you.", read: true, createdAt: "2024-01-20T09:00:00Z", link: "/dashboard/leads" },
  { id: "n5", type: "success", title: "Task completed", message: "Sarah completed the Q4 data cleanup task.", read: true, createdAt: "2024-01-18T17:00:00Z" },
];
