"use client";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, Users, UserCheck, GitBranch, Calendar,
  CheckSquare, BarChart3, Settings, ChevronLeft, ChevronRight,
  Zap, Building2, Star, Bell
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { currentUser } from "@/lib/data";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/leads", label: "Leads", icon: Users, badge: 8 },
  { href: "/dashboard/customers", label: "Customers", icon: UserCheck },
  { href: "/dashboard/pipeline", label: "Pipeline", icon: GitBranch },
  { href: "/dashboard/meetings", label: "Meetings", icon: Calendar },
  { href: "/dashboard/tasks", label: "Tasks", icon: CheckSquare, badge: 4 },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
];

const bottomItems = [
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 70 : 240 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative flex flex-col h-full glass-strong border-r border-white/5 overflow-hidden flex-shrink-0"
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-4 py-5 border-b border-white/5", collapsed && "justify-center")}>
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 shadow-glow-sm">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.15 }}>
              <span className="font-bold text-sm text-white">PipelineIQ</span>
              <span className="font-bold text-sm text-primary"> AI</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Workspace */}
      {!collapsed && (
        <div className="px-3 py-3 border-b border-white/5">
          <button className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors text-left">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <Building2 className="w-3 h-3 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">Acme Corp</p>
              <p className="text-xs text-muted">Pro Plan</p>
            </div>
          </button>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto hide-scrollbar">
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link key={href} href={href}>
              <motion.div
                whileHover={{ x: collapsed ? 0 : 2 }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group",
                  collapsed && "justify-center",
                  active
                    ? "bg-primary/15 text-primary border border-primary/20"
                    : "text-muted hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-4 h-4 flex-shrink-0", active && "text-primary")} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 truncate">
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {badge && !collapsed && (
                  <span className="ml-auto text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">{badge}</span>
                )}
                {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r-full" />}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-[#1E2D45] text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {label}
                  </div>
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-white/5 space-y-0.5">
        {bottomItems.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href}>
            <div className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-white hover:bg-white/5 transition-all", collapsed && "justify-center")}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </div>
          </Link>
        ))}
        <Link href="/login" className="block mt-2">
          <div className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-danger/20 group transition-all cursor-pointer", collapsed && "justify-center")}>
            <Avatar name={currentUser.name} size="sm" />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">{currentUser.name}</p>
                <p className="text-xs text-muted group-hover:text-danger/90 transition-colors">Sign out</p>
              </div>
            )}
          </div>
        </Link>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-[72px] -right-3 w-6 h-6 rounded-full bg-[#1E2D45] border border-white/10 flex items-center justify-center hover:bg-[#2D4060] transition-colors z-10"
      >
        {collapsed ? <ChevronRight className="w-3 h-3 text-muted" /> : <ChevronLeft className="w-3 h-3 text-muted" />}
      </button>
    </motion.aside>
  );
}
