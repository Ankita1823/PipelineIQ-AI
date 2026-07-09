"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Sun, Moon, Command, X, ChevronRight } from "lucide-react";
import { cn, formatRelativeTime } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { currentUser, notifications, leads, customers, deals } from "@/lib/data";
import Link from "next/link";
import { useRouter } from "next/navigation";

const allSearchItems = [
  ...leads.map(l => ({ type: "Lead", label: l.name, sub: l.company, href: "/dashboard/leads", icon: "👤" })),
  ...customers.map(c => ({ type: "Customer", label: c.name, sub: c.company, href: "/dashboard/customers", icon: "🏢" })),
  ...deals.map(d => ({ type: "Deal", label: d.title, sub: d.customerName, href: "/dashboard/pipeline", icon: "💼" })),
  { type: "Page", label: "Analytics", sub: "Revenue & Sales", href: "/dashboard/analytics", icon: "📊" },
  { type: "Page", label: "Meetings", sub: "Schedule & view", href: "/dashboard/meetings", icon: "📅" },
  { type: "Page", label: "Tasks", sub: "Manage tasks", href: "/dashboard/tasks", icon: "✅" },
  { type: "Page", label: "Settings", sub: "Preferences", href: "/dashboard/settings", icon: "⚙️" },
];

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const filtered = query ? allSearchItems.filter(i => i.label.toLowerCase().includes(query.toLowerCase()) || i.sub.toLowerCase().includes(query.toLowerCase())) : allSearchItems.slice(0, 6);

  useEffect(() => { setSelected(0); }, [query]);

  const navigate = useCallback((href: string) => { router.push(href); onClose(); setQuery(""); }, [router, onClose]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
      if (e.key === "Enter" && filtered[selected]) navigate(filtered[selected].href);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, filtered, selected, navigate]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.97 }}
            className="relative w-full max-w-xl glass-strong border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
              <Search className="w-4 h-4 text-muted flex-shrink-0" />
              <input
                autoFocus value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Search leads, deals, customers, pages..."
                className="flex-1 bg-transparent text-white placeholder-muted text-sm outline-none"
              />
              <button onClick={onClose} className="p-1 rounded hover:bg-white/10 transition-colors"><X className="w-3.5 h-3.5 text-muted" /></button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-muted text-sm">No results for "{query}"</div>
              ) : (
                <div className="p-2">
                  {filtered.map((item, i) => (
                    <button key={i} onClick={() => navigate(item.href)} onMouseEnter={() => setSelected(i)}
                      className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors", i === selected ? "bg-primary/15 text-white" : "text-muted hover:bg-white/5")}
                    >
                      <span className="text-base w-7 text-center">{item.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-sm font-medium truncate", i === selected ? "text-white" : "text-white/80")}>{item.label}</p>
                        <p className="text-xs text-muted truncate">{item.type} · {item.sub}</p>
                      </div>
                      {i === selected && <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="px-4 py-2 border-t border-white/5 flex items-center gap-4 text-xs text-muted">
              <span>↑↓ Navigate</span><span>↵ Open</span><span>Esc Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function NotificationsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const unread = notifications.filter(n => !n.read);
  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.97 }}
            className="absolute right-0 top-12 z-50 w-80 glass-strong border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <h3 className="font-semibold text-white">Notifications</h3>
              {unread.length > 0 && <span className="text-xs text-primary">{unread.length} unread</span>}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map(n => (
                <div key={n.id} className={cn("p-4 border-b border-white/5 hover:bg-white/3 transition-colors", !n.read && "bg-primary/5")}>
                  <div className="flex gap-3">
                    <div className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0", n.type === "success" ? "bg-success" : n.type === "warning" ? "bg-warning" : n.type === "error" ? "bg-danger" : "bg-accent")} />
                    <div>
                      <p className="text-sm font-medium text-white">{n.title}</p>
                      <p className="text-xs text-muted mt-0.5">{n.message}</p>
                      <p className="text-xs text-muted/50 mt-1">{formatRelativeTime(n.createdAt)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function TopNav({ title }: { title?: string }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setCmdOpen(true); }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <header className="h-14 flex items-center justify-between px-6 glass-strong border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-4">
          {title && <h1 className="text-sm font-semibold text-white">{title}</h1>}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/8 border border-white/5 text-sm text-muted transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:block text-xs">Search...</span>
            <kbd className="hidden sm:flex items-center gap-1 text-[10px] bg-white/10 px-1.5 py-0.5 rounded ml-2">
              <Command className="w-2.5 h-2.5" />K
            </kbd>
          </button>
          <button onClick={() => setDark(!dark)} className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            {dark ? <Sun className="w-4 h-4 text-muted" /> : <Moon className="w-4 h-4 text-muted" />}
          </button>
          <div className="relative">
            <button onClick={() => setNotifOpen(!notifOpen)} className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors relative">
              <Bell className="w-4 h-4 text-muted" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary rounded-full text-[9px] text-white font-bold flex items-center justify-center">{unreadCount}</span>
              )}
            </button>
            <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
          </div>
          <Avatar name={currentUser.name} size="sm" className="cursor-pointer" />
        </div>
      </header>
    </>
  );
}
