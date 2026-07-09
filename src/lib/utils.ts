import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(date: string, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...options,
  }).format(new Date(date));
}

export function formatRelativeTime(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const diff = now.getTime() - then.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-success";
  if (score >= 60) return "text-warning";
  if (score >= 40) return "text-orange-400";
  return "text-danger";
}

export function getScoreBg(score: number): string {
  if (score >= 80) return "bg-success/20 text-success";
  if (score >= 60) return "bg-warning/20 text-warning";
  if (score >= 40) return "bg-orange-500/20 text-orange-400";
  return "bg-danger/20 text-danger";
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case "urgent": return "bg-danger/20 text-danger border-danger/30";
    case "high": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
    case "medium": return "bg-warning/20 text-warning border-warning/30";
    case "low": return "bg-muted/20 text-muted border-muted/30";
    default: return "bg-muted/20 text-muted border-muted/30";
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case "active": case "won": case "completed": case "qualified":
      return "bg-success/20 text-success border-success/30";
    case "new": case "prospecting": case "todo":
      return "bg-primary/20 text-primary border-primary/30";
    case "contacted": case "in_progress": case "qualification": case "proposal":
      return "bg-accent/20 text-accent border-accent/30";
    case "negotiation": case "review":
      return "bg-warning/20 text-warning border-warning/30";
    case "churned": case "lost": case "closed_lost": case "unqualified":
      return "bg-danger/20 text-danger border-danger/30";
    case "inactive": case "converted":
      return "bg-secondary/20 text-secondary-400 border-secondary/30";
    default: return "bg-muted/20 text-muted border-muted/30";
  }
}
