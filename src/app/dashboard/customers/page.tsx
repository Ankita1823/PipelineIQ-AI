"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, LayoutGrid, List, Mail, Phone, Globe, Building2, Trash2, Edit2 } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { customers as initialCustomers } from "@/lib/data";
import type { Customer } from "@/lib/types";

function CustomerCard({ c, onEdit, onDelete }: { c: Customer; onEdit: () => void; onDelete: () => void }) {
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
      className="glass-card rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all group cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar name={c.name} size="md" />
          <div>
            <h3 className="font-medium text-white text-sm">{c.name}</h3>
            <p className="text-xs text-muted">{c.position}</p>
          </div>
        </div>
        <Badge label={c.status} variant="status" />
      </div>
      <div className="flex items-center gap-2 mb-3">
        <Building2 className="w-3.5 h-3.5 text-muted flex-shrink-0" />
        <span className="text-sm text-white/80">{c.company}</span>
        {c.industry && <span className="text-xs text-muted">· {c.industry}</span>}
      </div>
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center gap-2 text-xs text-muted">
          <Mail className="w-3 h-3" /> <span className="truncate">{c.email}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted">
          <Phone className="w-3 h-3" /> <span>{c.phone}</span>
        </div>
        {c.website && <div className="flex items-center gap-2 text-xs text-muted">
          <Globe className="w-3 h-3" /> <span className="truncate">{c.website}</span>
        </div>}
      </div>
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-white/5 rounded-lg p-2">
          <p className="text-xs text-muted">Revenue</p>
          <p className="text-sm font-semibold text-white">{formatCurrency(c.revenue, true)}</p>
        </div>
        <div className="bg-white/5 rounded-lg p-2">
          <p className="text-xs text-muted">Deals</p>
          <p className="text-sm font-semibold text-white">{c.deals}</p>
        </div>
      </div>
      {c.tags.length > 0 && <div className="flex flex-wrap gap-1 mb-4">{c.tags.map(t => <Badge key={t} label={t} />)}</div>}
      <div className="flex items-center justify-between pt-3 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs text-muted">Last contact: {formatDate(c.lastContact, { month: "short", day: "numeric" })}</span>
        <div className="flex gap-1">
          <button onClick={onEdit} className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"><Edit2 className="w-3.5 h-3.5 text-muted" /></button>
          <button onClick={onDelete} className="w-7 h-7 rounded-lg hover:bg-danger/20 flex items-center justify-center transition-colors"><Trash2 className="w-3.5 h-3.5 text-muted" /></button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [modal, setModal] = useState<{ open: boolean; customer?: Customer }>({ open: false });

  const filtered = customers.filter(c =>
    (!search || c.name.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase()))
    && (statusFilter === "all" || c.status === statusFilter)
  );

  const deleteCustomer = (id: string) => setCustomers(cs => cs.filter(c => c.id !== id));

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Customers</h1>
          <p className="text-muted text-sm mt-1">{customers.length} total · {customers.filter(c => c.status === "active").length} active</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setModal({ open: true })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-glow-sm">
          <Plus className="w-4 h-4" /> Add Customer
        </motion.button>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        className="glass-card rounded-2xl p-4 border border-white/5 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-48 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white outline-none appearance-none cursor-pointer hover:bg-white/10 transition-colors">
          {["all", "active", "inactive", "churned"].map(s => <option key={s} value={s} className="bg-[#182235] capitalize">{s === "all" ? "All Status" : s}</option>)}
        </select>
        <div className="flex gap-1 bg-white/5 rounded-xl p-1">
          <button onClick={() => setView("grid")} className={cn("w-8 h-7 rounded-lg flex items-center justify-center transition-colors", view === "grid" ? "bg-primary/20 text-primary" : "text-muted hover:text-white")}>
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button onClick={() => setView("list")} className={cn("w-8 h-7 rounded-lg flex items-center justify-center transition-colors", view === "list" ? "bg-primary/20 text-primary" : "text-muted hover:text-white")}>
            <List className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {view === "grid" ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(c => (
            <CustomerCard key={c.id} c={c} onEdit={() => setModal({ open: true, customer: c })} onDelete={() => deleteCustomer(c.id)} />
          ))}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-2xl border border-white/5 overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-white/5">
              {["Customer", "Company", "Status", "Revenue", "Deals", "Last Contact", ""].map(h => <th key={h} className="text-left text-xs text-muted font-medium px-4 py-3">{h}</th>)}
            </tr></thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="hover:bg-white/2 transition-colors group">
                  <td className="px-4 py-3.5"><div className="flex items-center gap-3"><Avatar name={c.name} size="sm" /><div><p className="text-sm font-medium text-white">{c.name}</p><p className="text-xs text-muted">{c.email}</p></div></div></td>
                  <td className="px-4 py-3.5 text-sm text-white">{c.company}</td>
                  <td className="px-4 py-3.5"><Badge label={c.status} variant="status" /></td>
                  <td className="px-4 py-3.5 text-sm font-medium text-white">{formatCurrency(c.revenue, true)}</td>
                  <td className="px-4 py-3.5 text-sm text-white">{c.deals}</td>
                  <td className="px-4 py-3.5 text-xs text-muted">{formatDate(c.lastContact, { month: "short", day: "numeric" })}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setModal({ open: true, customer: c })} className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center"><Edit2 className="w-3.5 h-3.5 text-muted" /></button>
                      <button onClick={() => deleteCustomer(c.id)} className="w-7 h-7 rounded-lg hover:bg-danger/20 flex items-center justify-center"><Trash2 className="w-3.5 h-3.5 text-muted" /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Building2 className="w-12 h-12 text-muted/30 mx-auto mb-3" />
          <p className="text-muted">No customers found</p>
        </div>
      )}

      <Modal open={modal.open} onClose={() => setModal({ open: false })} title={modal.customer ? "Edit Customer" : "Add Customer"} size="md">
        <div className="space-y-4">
          {[["name", "Full Name"], ["email", "Email"], ["phone", "Phone"], ["company", "Company"], ["position", "Position"]].map(([k, label]) => (
            <div key={k}>
              <label className="block text-xs text-muted mb-1.5">{label}</label>
              <input defaultValue={(modal.customer as any)?.[k] || ""}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button onClick={() => setModal({ open: false })} className="flex-1 py-2.5 rounded-xl border border-white/10 text-sm text-muted hover:bg-white/5 transition-colors">Cancel</button>
            <button onClick={() => setModal({ open: false })} className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
