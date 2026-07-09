"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, Download, Brain, Mail, Phone, ChevronUp, ChevronDown, Trash2, Edit2, Eye } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { toast } from "sonner";
import { formatCurrency, formatRelativeTime, cn, getScoreBg } from "@/lib/utils";
import { leads as initialLeads, teamMembers } from "@/lib/data";
import type { Lead, LeadStatus, Priority } from "@/lib/types";

const statusOptions: LeadStatus[] = ["new", "contacted", "qualified", "unqualified", "converted"];
const priorityOptions: Priority[] = ["low", "medium", "high", "urgent"];
const sourceOptions = ["LinkedIn", "Referral", "Website", "Cold Email", "Event", "Other"];

function LeadForm({ lead, onSave, onClose }: { lead?: Partial<Lead>; onSave: (l: Partial<Lead>) => void; onClose: () => void }) {
  const [form, setForm] = useState<Partial<Lead>>(lead || { status: "new", priority: "medium", source: "LinkedIn", aiScore: Math.floor(Math.random() * 40) + 50, tags: [] });
  const set = (k: keyof Lead, v: any) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {[["name", "Full Name"], ["email", "Email"], ["phone", "Phone"], ["company", "Company"], ["position", "Position"]].map(([k, label]) => (
          <div key={k} className={k === "name" || k === "email" ? "col-span-2" : ""}>
            <label className="block text-xs text-muted mb-1.5">{label}</label>
            <input value={(form as any)[k] || ""} onChange={e => set(k as keyof Lead, e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors" />
          </div>
        ))}
        {[["status", "Status", statusOptions], ["priority", "Priority", priorityOptions], ["source", "Source", sourceOptions]].map(([k, label, opts]) => (
          <div key={k as string}>
            <label className="block text-xs text-muted mb-1.5">{label as string}</label>
            <select value={(form as any)[k as string] || ""} onChange={e => set(k as keyof Lead, e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors appearance-none">
              {(opts as string[]).map(o => <option key={o} value={o} className="bg-[#182235]">{o}</option>)}
            </select>
          </div>
        ))}
        <div>
          <label className="block text-xs text-muted mb-1.5">Est. Value ($)</label>
          <input type="number" value={form.value || ""} onChange={e => set("value", Number(e.target.value))}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs text-muted mb-1.5">Notes</label>
          <textarea value={form.notes || ""} onChange={e => set("notes", e.target.value)} rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors resize-none" />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-white/10 text-sm text-muted hover:bg-white/5 transition-colors">Cancel</button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSave(form)}
          className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          {lead?.id ? "Save Changes" : "Add Lead"}
        </motion.button>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sort, setSort] = useState<{ key: keyof Lead; dir: "asc" | "desc" }>({ key: "createdAt", dir: "desc" });
  const [selected, setSelected] = useState<string[]>([]);
  const [modal, setModal] = useState<{ type: "add" | "edit" | "view"; lead?: Lead } | null>(null);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filtered = leads
    .filter(l => {
      const q = search.toLowerCase();
      return (!q || l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q) || l.email.toLowerCase().includes(q))
        && (statusFilter === "all" || l.status === statusFilter)
        && (priorityFilter === "all" || l.priority === priorityFilter);
    })
    .sort((a, b) => {
      const av = (a as any)[sort.key], bv = (b as any)[sort.key];
      return sort.dir === "asc" ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1);
    });

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  const toggleSort = (key: keyof Lead) => setSort(s => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));
  const toggleSelect = (id: string) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = () => setSelected(s => s.length === paginated.length ? [] : paginated.map(l => l.id));

  const deleteLead = (id: string) => {
    const leadToDelete = leads.find(l => l.id === id);
    if (!leadToDelete) return;
    setLeads(ls => ls.filter(l => l.id !== id));
    toast("Lead deleted", {
      description: `${leadToDelete.name} has been deleted.`,
      action: { label: "Undo", onClick: () => setLeads(ls => [leadToDelete, ...ls]) }
    });
  };
  
  const deleteSelected = () => {
    const leadsToDelete = leads.filter(l => selected.includes(l.id));
    setLeads(ls => ls.filter(l => !selected.includes(l.id)));
    setSelected([]);
    toast(`${leadsToDelete.length} leads deleted`, {
      action: { label: "Undo", onClick: () => setLeads(ls => [...leadsToDelete, ...ls]) }
    });
  };

  const saveLead = (form: Partial<Lead>) => {
    if (modal?.lead?.id) setLeads(ls => ls.map(l => l.id === modal.lead!.id ? { ...l, ...form } : l));
    else setLeads(ls => [{ ...form, id: `l${Date.now()}`, createdAt: new Date().toISOString(), lastActivity: new Date().toISOString(), assignedTo: "u1" } as Lead, ...ls]);
    setModal(null);
  };

  const SortIcon = ({ k }: { k: keyof Lead }) => sort.key === k
    ? (sort.dir === "asc" ? <ChevronUp className="w-3 h-3 text-primary" /> : <ChevronDown className="w-3 h-3 text-primary" />)
    : <ChevronUp className="w-3 h-3 text-muted/30" />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Leads</h1>
          <p className="text-muted text-sm mt-1">{leads.length} total leads · {leads.filter(l => l.status === "qualified").length} qualified</p>
        </div>
        <div className="flex gap-2">
          {selected.length > 0 && (
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={deleteSelected}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-danger/20 text-danger border border-danger/30 text-sm font-medium hover:bg-danger/30 transition-colors">
              <Trash2 className="w-4 h-4" /> Delete ({selected.length})
            </motion.button>
          )}
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-muted hover:bg-white/10 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setModal({ type: "add" })}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-glow-sm">
            <Plus className="w-4 h-4" /> Add Lead
          </motion.button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-4 border border-white/5 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search leads..." className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors" />
        </div>
        <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white outline-none appearance-none cursor-pointer hover:bg-white/10 transition-colors">
          <option value="all" className="bg-[#182235]">All Status</option>
          {statusOptions.map(s => <option key={s} value={s} className="bg-[#182235] capitalize">{s}</option>)}
        </select>
        <select value={priorityFilter} onChange={e => { setPriorityFilter(e.target.value); setPage(1); }}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white outline-none appearance-none cursor-pointer hover:bg-white/10 transition-colors">
          <option value="all" className="bg-[#182235]">All Priority</option>
          {priorityOptions.map(p => <option key={p} value={p} className="bg-[#182235] capitalize">{p}</option>)}
        </select>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="glass-card rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="w-10 px-4 py-3">
                  <input type="checkbox" checked={selected.length === paginated.length && paginated.length > 0} onChange={toggleAll}
                    className="rounded border-white/20 bg-white/5 accent-primary" />
                </th>
                {[["name", "Lead"], ["company", "Company"], ["status", "Status"], ["priority", "Priority"], ["aiScore", "AI Score"], ["value", "Value"], ["lastActivity", "Last Activity"]].map(([k, label]) => (
                  <th key={k} className="text-left text-xs text-muted font-medium px-4 py-3 cursor-pointer hover:text-white transition-colors" onClick={() => toggleSort(k as keyof Lead)}>
                    <span className="flex items-center gap-1">{label}<SortIcon k={k as keyof Lead} /></span>
                  </th>
                ))}
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {paginated.map((lead, i) => (
                  <motion.tr key={lead.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ delay: i * 0.03 }} className="hover:bg-white/2 transition-colors group">
                    <td className="px-4 py-3.5">
                      <input type="checkbox" checked={selected.includes(lead.id)} onChange={() => toggleSelect(lead.id)}
                        className="rounded border-white/20 bg-white/5 accent-primary" />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={lead.name} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-white">{lead.name}</p>
                          <p className="text-xs text-muted">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div>
                        <p className="text-sm text-white">{lead.company}</p>
                        <p className="text-xs text-muted">{lead.position}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><Badge label={lead.status} variant="status" /></td>
                    <td className="px-4 py-3.5"><Badge label={lead.priority} variant="priority" /></td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: `conic-gradient(${lead.aiScore >= 80 ? "#22C55E" : lead.aiScore >= 60 ? "#F59E0B" : "#EF4444"} ${lead.aiScore * 3.6}deg, rgba(255,255,255,0.05) 0)` }}>
                          <span className="text-white">{lead.aiScore}</span>
                        </div>
                        <Brain className="w-3.5 h-3.5 text-muted" />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm font-medium text-white">{formatCurrency(lead.value, true)}</td>
                    <td className="px-4 py-3.5 text-xs text-muted">{formatRelativeTime(lead.lastActivity)}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setModal({ type: "view", lead })} className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"><Eye className="w-3.5 h-3.5 text-muted" /></button>
                        <button onClick={() => setModal({ type: "edit", lead })} className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"><Edit2 className="w-3.5 h-3.5 text-muted" /></button>
                        <button onClick={() => deleteLead(lead.id)} className="w-7 h-7 rounded-lg hover:bg-danger/20 flex items-center justify-center transition-colors"><Trash2 className="w-3.5 h-3.5 text-muted hover:text-danger" /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
          <p className="text-xs text-muted">Showing {Math.min((page - 1) * pageSize + 1, filtered.length)}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}</p>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={cn("w-7 h-7 rounded-lg text-xs transition-colors", page === i + 1 ? "bg-primary text-white" : "text-muted hover:bg-white/10")}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Modals */}
      <Modal open={modal?.type === "add"} onClose={() => setModal(null)} title="Add New Lead" size="lg">
        <LeadForm onSave={saveLead} onClose={() => setModal(null)} />
      </Modal>
      <Modal open={modal?.type === "edit"} onClose={() => setModal(null)} title="Edit Lead" size="lg">
        {modal?.lead && <LeadForm lead={modal.lead} onSave={saveLead} onClose={() => setModal(null)} />}
      </Modal>
      <Modal open={modal?.type === "view"} onClose={() => setModal(null)} title="Lead Details" size="md">
        {modal?.lead && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar name={modal.lead.name} size="lg" />
              <div>
                <h3 className="font-semibold text-white">{modal.lead.name}</h3>
                <p className="text-muted text-sm">{modal.lead.position} @ {modal.lead.company}</p>
                <div className="flex gap-2 mt-2">
                  <Badge label={modal.lead.status} variant="status" />
                  <Badge label={modal.lead.priority} variant="priority" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[["Email", modal.lead.email], ["Phone", modal.lead.phone], ["Source", modal.lead.source], ["AI Score", String(modal.lead.aiScore)], ["Value", formatCurrency(modal.lead.value)], ["Last Activity", formatRelativeTime(modal.lead.lastActivity)]].map(([k, v]) => (
                <div key={k} className="bg-white/5 rounded-xl p-3">
                  <p className="text-xs text-muted">{k}</p>
                  <p className="text-sm text-white font-medium mt-0.5">{v}</p>
                </div>
              ))}
            </div>
            {modal.lead.notes && (
              <div className="bg-white/5 rounded-xl p-3">
                <p className="text-xs text-muted mb-1">Notes</p>
                <p className="text-sm text-white">{modal.lead.notes}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
