export type UserRole = "admin" | "manager" | "sales_rep" | "viewer";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  department?: string;
  createdAt: string;
}

export type LeadStatus = "new" | "contacted" | "qualified" | "unqualified" | "converted";
export type Priority = "low" | "medium" | "high" | "urgent";

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: LeadStatus;
  priority: Priority;
  source: string;
  aiScore: number;
  value: number;
  tags: string[];
  assignedTo: string;
  notes: string;
  createdAt: string;
  lastActivity: string;
  nextFollowUp?: string;
}

export type CustomerStatus = "active" | "inactive" | "churned" | "prospect";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: CustomerStatus;
  revenue: number;
  deals: number;
  lastContact: string;
  avatar?: string;
  tags: string[];
  assignedTo: string;
  address?: string;
  website?: string;
  industry?: string;
  createdAt: string;
}

export type DealStage =
  | "prospecting"
  | "qualification"
  | "proposal"
  | "negotiation"
  | "closed_won"
  | "closed_lost";

export interface Deal {
  id: string;
  title: string;
  customerId: string;
  customerName: string;
  value: number;
  stage: DealStage;
  probability: number;
  expectedClose: string;
  assignedTo: string;
  priority: Priority;
  tags: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskStatus = "todo" | "in_progress" | "review" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assignedTo: string;
  dueDate: string;
  relatedTo?: { type: "lead" | "customer" | "deal"; id: string; name: string };
  tags: string[];
  createdAt: string;
}

export interface Meeting {
  id: string;
  title: string;
  description: string;
  attendees: string[];
  date: string;
  startTime: string;
  endTime: string;
  type: "call" | "video" | "in_person";
  status: "scheduled" | "completed" | "cancelled";
  relatedTo?: { type: "lead" | "customer" | "deal"; id: string; name: string };
  notes?: string;
  meetingLink?: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: "call" | "email" | "meeting" | "note" | "deal_updated" | "lead_created" | "task_completed";
  description: string;
  user: string;
  relatedTo: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export interface KPIMetric {
  label: string;
  value: number | string;
  change: number;
  changeLabel: string;
  trend: "up" | "down" | "neutral";
  icon: string;
  color: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
  target: number;
  deals: number;
}

export interface FunnelData {
  stage: string;
  count: number;
  value: number;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  deals: number;
  revenue: number;
  winRate: number;
}

export interface Notification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AIInsight {
  id: string;
  type: "follow_up" | "risk" | "opportunity" | "forecast";
  title: string;
  description: string;
  priority: Priority;
  relatedTo?: string;
  action?: string;
  confidence: number;
}
