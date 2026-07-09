"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface KPICardProps {
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  trend: "up" | "down" | "neutral";
  icon: React.ReactNode;
  gradient?: string;
  delay?: number;
}

export function KPICard({ label, value, change, changeLabel, trend, icon, gradient = "from-primary/20 to-primary/5", delay = 0 }: KPICardProps) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" ? "text-success" : trend === "down" ? "text-danger" : "text-muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group cursor-default"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center", gradient)}>
          {icon}
        </div>
        <div className={cn("flex items-center gap-1 text-xs font-medium", trendColor)}>
          <TrendIcon className="w-3 h-3" />
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      <motion.p
        className="text-2xl font-bold text-white mb-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
      >
        {value}
      </motion.p>
      <p className="text-sm text-muted">{label}</p>
      <p className="text-xs text-muted/60 mt-1">{changeLabel}</p>
    </motion.div>
  );
}
