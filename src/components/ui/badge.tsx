"use client";
import { cn, getPriorityColor, getStatusColor } from "@/lib/utils";

interface BadgeProps {
  label: string;
  variant?: "priority" | "status" | "tag" | "score";
  score?: number;
  className?: string;
}

export function Badge({ label, variant = "tag", score, className }: BadgeProps) {
  let colorClass = "bg-white/10 text-muted border-white/10";
  if (variant === "priority") colorClass = getPriorityColor(label.toLowerCase());
  else if (variant === "status") colorClass = getStatusColor(label.toLowerCase().replace(" ", "_"));
  else if (variant === "score" && score !== undefined) {
    colorClass = score >= 80 ? "bg-success/20 text-success border-success/30" : score >= 60 ? "bg-warning/20 text-warning border-warning/30" : score >= 40 ? "bg-orange-500/20 text-orange-400 border-orange-500/30" : "bg-danger/20 text-danger border-danger/30";
  }

  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border capitalize", colorClass, className)}>
      {variant === "score" && score !== undefined ? `${score}` : label.replace(/_/g, " ")}
    </span>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((t) => <Badge key={t} label={t} variant="tag" />)}
    </div>
  );
}
