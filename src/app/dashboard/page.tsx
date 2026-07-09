"use client";
import { motion } from "framer-motion";
import { DollarSign, Users, TrendingUp, Target, Brain, ArrowRight, Clock, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { KPICard } from "@/components/ui/kpi-card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatRelativeTime, getStatusColor, cn } from "@/lib/utils";
import { revenueData, leads, activities, aiInsights, deals, teamMembers } from "@/lib/data";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
} from "recharts";
import Link from "next/link";

const insightIcons = {
  follow_up: <Clock className="w-4 h-4" />,
  risk: <AlertTriangle className="w-4 h-4" />,
  opportunity: <Lightbulb className="w-4 h-4" />,
  forecast: <TrendingUp className="w-4 h-4" />,
};
const insightColors = {
  follow_up: "border-warning/30 bg-warning/5",
  risk: "border-danger/30 bg-danger/5",
  opportunity: "border-success/30 bg-success/5",
  forecast: "border-accent/30 bg-accent/5",
};
const insightIconColors = {
  follow_up: "text-warning bg-warning/20",
  risk: "text-danger bg-danger/20",
  opportunity: "text-success bg-success/20",
  forecast: "text-accent bg-accent/20",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs text-muted mb-2">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} className="text-sm font-medium" style={{ color: p.color }}>
          {p.name === "revenue" ? formatCurrency(p.value) : formatCurrency(p.value)} <span className="text-muted text-xs">{p.name}</span>
        </p>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const totalRevenue = revenueData.reduce((a, b) => a + b.revenue, 0);
  const totalLeads = leads.length;
  const wonDeals = deals.filter(d => d.stage === "closed_won").length;
  const winRate = Math.round((wonDeals / deals.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Good morning, Alex 👋</h1>
          <p className="text-muted text-sm mt-1">Here's what's happening with your pipeline today.</p>
        </div>
        <Link href="/dashboard/pipeline">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/20 text-primary border border-primary/30 text-sm font-medium hover:bg-primary/30 transition-colors">
            View Pipeline <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="Total Revenue" value={formatCurrency(totalRevenue, true)} change={18.5} changeLabel="vs last 6 months" trend="up"
          icon={<DollarSign className="w-5 h-5 text-primary" />} gradient="from-primary/20 to-primary/5" delay={0} />
        <KPICard label="Total Leads" value={String(totalLeads)} change={12} changeLabel="+3 this week" trend="up"
          icon={<Users className="w-5 h-5 text-secondary-400" />} gradient="from-secondary/20 to-secondary/5" delay={0.05} />
        <KPICard label="Win Rate" value={`${winRate}%`} change={5.2} changeLabel="vs last quarter" trend="up"
          icon={<TrendingUp className="w-5 h-5 text-success" />} gradient="from-success/20 to-success/5" delay={0.1} />
        <KPICard label="Avg Deal Size" value="$82K" change={-3.1} changeLabel="vs last month" trend="down"
          icon={<Target className="w-5 h-5 text-accent" />} gradient="from-accent/20 to-accent/5" delay={0.15} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-white">Revenue Overview</h2>
              <p className="text-xs text-muted mt-0.5">Last 7 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary" />Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-white/20" />Target</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5B5FFF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#5B5FFF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#94A3B8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="target" stroke="#94A3B8" strokeWidth={1.5} fill="url(#tgtGrad)" strokeDasharray="4 2" />
              <Area type="monotone" dataKey="revenue" stroke="#5B5FFF" strokeWidth={2.5} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pipeline Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <h2 className="font-semibold text-white mb-4">Pipeline Summary</h2>
          <div className="space-y-3">
            {[
              { stage: "Prospecting", count: 2, value: 70000, color: "#5B5FFF" },
              { stage: "Qualification", count: 2, value: 160000, color: "#8B5CF6" },
              { stage: "Proposal", count: 1, value: 85000, color: "#06B6D4" },
              { stage: "Negotiation", count: 1, value: 120000, color: "#F59E0B" },
              { stage: "Won", count: 1, value: 240000, color: "#22C55E" },
            ].map(({ stage, count, value, color }) => (
              <div key={stage} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted">{stage}</span>
                    <span className="text-white font-medium">{formatCurrency(value, true)}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((value / 240000) * 100, 100)}%` }}
                      transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                      className="h-full rounded-full" style={{ backgroundColor: color }} />
                  </div>
                </div>
                <span className="text-xs text-muted w-4 text-right">{count}</span>
              </div>
            ))}
          </div>
          <Link href="/dashboard/pipeline" className="mt-4 flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors">
            View all deals <ArrowRight className="w-3 h-3" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* AI Insights */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-4 h-4 text-primary" />
            <h2 className="font-semibold text-white">AI Insights</h2>
            <span className="text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded-full ml-auto">{aiInsights.length}</span>
          </div>
          <div className="space-y-3">
            {aiInsights.map((insight, i) => (
              <motion.div key={insight.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.05 }}
                className={cn("p-3 rounded-xl border", insightColors[insight.type])}>
                <div className="flex items-start gap-2">
                  <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5", insightIconColors[insight.type])}>
                    {insightIcons[insight.type]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{insight.title}</p>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed line-clamp-2">{insight.description}</p>
                    {insight.action && (
                      <button className="mt-2 text-xs text-primary hover:underline">{insight.action} →</button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Leads */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white">Recent Leads</h2>
            <Link href="/dashboard/leads" className="text-xs text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {leads.slice(0, 5).map((lead, i) => (
              <motion.div key={lead.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.04 }}
                className="flex items-center gap-3 group cursor-pointer">
                <Avatar name={lead.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate group-hover:text-primary transition-colors">{lead.name}</p>
                  <p className="text-xs text-muted truncate">{lead.company}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={cn("text-xs px-1.5 py-0.5 rounded border capitalize", getStatusColor(lead.status))}>{lead.status}</span>
                  <span className="text-xs font-mono text-muted">{lead.aiScore}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <h2 className="font-semibold text-white mb-4">Activity Timeline</h2>
          <div className="space-y-4 relative">
            <div className="absolute left-3.5 top-0 bottom-0 w-px bg-white/5" />
            {activities.slice(0, 6).map((act, i) => (
              <motion.div key={act.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.04 }}
                className="flex items-start gap-3 relative pl-1">
                <div className="w-5 h-5 rounded-full bg-[#1E2D45] border border-white/10 flex items-center justify-center flex-shrink-0 z-10">
                  <CheckCircle2 className="w-3 h-3 text-muted" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-white/80 leading-relaxed">{act.description}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted">{act.user}</span>
                    <span className="text-muted">·</span>
                    <span className="text-xs text-muted">{formatRelativeTime(act.createdAt)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Team Performance */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
        className="glass-card rounded-2xl p-6 border border-white/5">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-white">Team Performance</h2>
          <Link href="/dashboard/analytics" className="text-xs text-primary hover:underline">Full analytics</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {["Rep", "Deals Closed", "Revenue", "Win Rate", "Performance"].map(h => (
                  <th key={h} className="text-left text-xs text-muted font-medium pb-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {teamMembers.map((m, i) => (
                <motion.tr key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.04 }}
                  className="hover:bg-white/2 transition-colors">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={m.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium text-white">{m.name}</p>
                        <p className="text-xs text-muted capitalize">{m.role.replace("_", " ")}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-sm text-white">{m.deals}</td>
                  <td className="py-3 pr-4 text-sm text-white font-medium">{formatCurrency(m.revenue, true)}</td>
                  <td className="py-3 pr-4">
                    <span className={cn("text-sm font-medium", m.winRate >= 70 ? "text-success" : m.winRate >= 60 ? "text-warning" : "text-danger")}>{m.winRate}%</span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${m.winRate}%` }}
                        transition={{ delay: 0.7 + i * 0.05, duration: 0.8 }}
                        className={cn("h-full rounded-full", m.winRate >= 70 ? "bg-success" : m.winRate >= 60 ? "bg-warning" : "bg-danger")} />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
