"use client";
import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Target, Users, Award } from "lucide-react";
import { KPICard } from "@/components/ui/kpi-card";
import { Avatar } from "@/components/ui/avatar";
import { formatCurrency, cn } from "@/lib/utils";
import { revenueData, funnelData, teamMembers, deals } from "@/lib/data";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";

const FUNNEL_COLORS = ["#5B5FFF", "#8B5CF6", "#06B6D4", "#F59E0B", "#22C55E"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs text-muted mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-sm font-medium" style={{ color: p.color }}>
          {typeof p.value === "number" && p.value > 1000 ? formatCurrency(p.value) : p.value}
          <span className="text-muted text-xs ml-1">{p.name}</span>
        </p>
      ))}
    </div>
  );
};

const winRate = Math.round((deals.filter(d => d.stage === "closed_won").length / deals.length) * 100);
const totalRevenue = revenueData.reduce((a, b) => a + b.revenue, 0);
const avgDealSize = Math.round(totalRevenue / revenueData.reduce((a, b) => a + b.deals, 0));

const pieData = [
  { name: "Won", value: deals.filter(d => d.stage === "closed_won").length },
  { name: "Lost", value: deals.filter(d => d.stage === "closed_lost").length },
  { name: "Active", value: deals.filter(d => !["closed_won", "closed_lost"].includes(d.stage)).length },
];

const radarData = teamMembers.map(m => ({ name: m.name.split(" ")[0], deals: m.deals, winRate: m.winRate, revenue: Math.round(m.revenue / 10000) }));

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-muted text-sm mt-1">Sales performance and revenue insights</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="Total Revenue" value={formatCurrency(totalRevenue, true)} change={18.5} changeLabel="vs last period" trend="up" icon={<DollarSign className="w-5 h-5 text-primary" />} gradient="from-primary/20 to-primary/5" delay={0} />
        <KPICard label="Win Rate" value={`${winRate}%`} change={5.2} changeLabel="vs last quarter" trend="up" icon={<TrendingUp className="w-5 h-5 text-success" />} gradient="from-success/20 to-success/5" delay={0.05} />
        <KPICard label="Avg Deal Size" value={formatCurrency(avgDealSize, true)} change={-3.1} changeLabel="vs last month" trend="down" icon={<Target className="w-5 h-5 text-accent" />} gradient="from-accent/20 to-accent/5" delay={0.1} />
        <KPICard label="Active Reps" value={String(teamMembers.length)} change={0} changeLabel="No change" trend="neutral" icon={<Users className="w-5 h-5 text-secondary-400" />} gradient="from-secondary/20 to-secondary/5" delay={0.15} />
      </div>

      {/* Revenue + Funnel Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6 border border-white/5">
          <h2 className="font-semibold text-white mb-6">Revenue vs Target</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="target" fill="rgba(148,163,184,0.15)" radius={[4, 4, 0, 0]} name="Target" />
              <Bar dataKey="revenue" fill="url(#barGrad)" radius={[4, 4, 0, 0]} name="Revenue" />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5B5FFF" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <h2 className="font-semibold text-white mb-4">Deal Outcomes</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                <Cell fill="#22C55E" /><Cell fill="#EF4444" /><Cell fill="#5B5FFF" />
              </Pie>
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span className="text-xs text-muted">{v}</span>} />
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: [FUNNEL_COLORS[4], "#EF4444", FUNNEL_COLORS[0]][i] }} />
                  <span className="text-muted">{d.name}</span>
                </div>
                <span className="text-white font-medium">{d.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Funnel + Trend Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <h2 className="font-semibold text-white mb-6">Sales Funnel</h2>
          <div className="space-y-3">
            {funnelData.map((stage, i) => (
              <div key={stage.stage}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted">{stage.stage}</span>
                  <span className="text-white font-medium">{stage.count} · {formatCurrency(stage.value, true)}</span>
                </div>
                <div className="h-7 bg-white/5 rounded-lg overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${(stage.count / funnelData[0].count) * 100}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-lg flex items-center px-3"
                    style={{ background: `linear-gradient(90deg, ${FUNNEL_COLORS[i]}40, ${FUNNEL_COLORS[i]}20)`, border: `1px solid ${FUNNEL_COLORS[i]}30` }}
                  >
                    <span className="text-xs font-medium" style={{ color: FUNNEL_COLORS[i] }}>{stage.count}</span>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="glass-card rounded-2xl p-6 border border-white/5">
          <h2 className="font-semibold text-white mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#06B6D4" strokeWidth={2.5} fill="url(#areaGrad)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Team Leaderboard */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-6 border border-white/5">
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-5 h-5 text-warning" />
          <h2 className="font-semibold text-white">Rep Leaderboard</h2>
        </div>
        <div className="space-y-3">
          {teamMembers.sort((a, b) => b.revenue - a.revenue).map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.05 }}
              className="flex items-center gap-4">
              <span className={cn("text-sm font-bold w-5 text-center", i === 0 ? "text-warning" : i === 1 ? "text-muted" : i === 2 ? "text-orange-600" : "text-muted/50")}>
                {i + 1}
              </span>
              <Avatar name={m.name} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-white">{m.name}</span>
                  <span className="text-sm font-semibold text-white">{formatCurrency(m.revenue, true)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${(m.revenue / teamMembers[0].revenue) * 100}%` }}
                      transition={{ delay: 0.6 + i * 0.05, duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" />
                  </div>
                  <span className="text-xs text-muted w-16 text-right">{m.deals} deals · {m.winRate}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
