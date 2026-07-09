"use client";
import { cn, getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  src?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = { xs: "w-6 h-6 text-xs", sm: "w-8 h-8 text-sm", md: "w-10 h-10 text-sm", lg: "w-12 h-12 text-base", xl: "w-16 h-16 text-lg" };
const colors = ["from-primary to-secondary", "from-accent to-primary", "from-secondary to-accent", "from-success to-accent", "from-warning to-danger"];

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const colorIdx = name.charCodeAt(0) % colors.length;
  return (
    <div className={cn("rounded-full flex items-center justify-center font-semibold bg-gradient-to-br text-white flex-shrink-0", sizes[size], !src && colors[colorIdx], className)}>
      {src ? <img src={src} alt={name} className="w-full h-full rounded-full object-cover" /> : getInitials(name)}
    </div>
  );
}

export function AvatarGroup({ names, max = 3 }: { names: string[]; max?: number }) {
  const visible = names.slice(0, max);
  const rest = names.length - max;
  return (
    <div className="flex -space-x-2">
      {visible.map((name) => <Avatar key={name} name={name} size="sm" className="ring-2 ring-[#182235]" />)}
      {rest > 0 && <div className="w-8 h-8 rounded-full bg-[#1E2D45] ring-2 ring-[#182235] flex items-center justify-center text-xs text-muted font-medium">+{rest}</div>}
    </div>
  );
}
