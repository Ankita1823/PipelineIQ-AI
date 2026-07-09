"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { DndContext, useDraggable, useDroppable, DragEndEvent, closestCorners, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { Plus, DollarSign, User2, Calendar, GripVertical, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Modal } from "@/components/ui/modal";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { deals as initialDeals } from "@/lib/data";
import type { Deal, DealStage } from "@/lib/types";

const STAGES: { id: DealStage; label: string; color: string }[] = [
  { id: "prospecting", label: "Prospecting", color: "#5B5FFF" },
  { id: "qualification", label: "Qualification", color: "#8B5CF6" },
  { id: "proposal", label: "Proposal", color: "#06B6D4" },
  { id: "negotiation", label: "Negotiation", color: "#F59E0B" },
  { id: "closed_won", label: "Closed Won", color: "#22C55E" },
  { id: "closed_lost", label: "Closed Lost", color: "#EF4444" },
];

function DealCard({ deal, onDelete }: { deal: Deal; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: deal.id,
    data: { deal }
  });
  
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: isDragging ? 50 : undefined,
  } : undefined;

  return (
    <motion.div ref={setNodeRef} style={style} {...attributes} {...listeners} layout whileHover={{ y: -2 }}
      className={cn("glass-card rounded-xl p-4 border border-white/5 transition-all cursor-grab active:cursor-grabbing group", isDragging && "opacity-80 scale-105 shadow-2xl border-primary/50")}>
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-sm font-medium text-white leading-tight flex-1 pr-2">{deal.title}</h4>
        <button onPointerDown={(e) => { e.stopPropagation(); onDelete(); }} className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded hover:bg-danger/20 flex items-center justify-center">
          <Trash2 className="w-3 h-3 text-muted" />
        </button>
      </div>
      <div className="flex items-center gap-1.5 mb-3">
        <DollarSign className="w-3.5 h-3.5 text-success" />
        <span className="text-sm font-semibold text-white">{formatCurrency(deal.value, true)}</span>
        <span className="text-xs text-muted ml-auto">{deal.probability}% likely</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-1 mb-3">
        <motion.div initial={{ width: 0 }} animate={{ width: `${deal.probability}%` }} transition={{ delay: 0.3, duration: 0.6 }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary" />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <User2 className="w-3 h-3" />{deal.customerName}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Calendar className="w-3 h-3" />{formatDate(deal.expectedClose, { month: "short", day: "numeric" })}
        </div>
      </div>
      {deal.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {deal.tags.map(t => <Badge key={t} label={t} />)}
        </div>
      )}
    </motion.div>
  );
}

function DroppableColumn({ id, label, color, deals, onAdd, onDeleteDeal, stageTotal }: any) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className={cn("flex-shrink-0 w-64 rounded-2xl transition-colors", isOver && "bg-white/5")}>
      <div className="flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
          <span className="text-sm font-medium text-white">{label}</span>
          <span className="text-xs text-muted bg-white/5 px-1.5 py-0.5 rounded-full">{deals.length}</span>
        </div>
        <button onClick={() => onAdd(id)} className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors">
          <Plus className="w-3.5 h-3.5 text-muted" />
        </button>
      </div>
      <div className="space-y-2 min-h-32 px-2 pb-10">
        {deals.map((deal: Deal) => (
          <DealCard key={deal.id} deal={deal} onDelete={() => onDeleteDeal(deal.id)} />
        ))}
        {deals.length === 0 && (
          <button onClick={() => onAdd(id)}
            className="w-full border-2 border-dashed border-white/10 rounded-xl p-6 text-xs text-muted hover:border-primary/30 hover:text-primary transition-colors flex flex-col items-center gap-2">
            <Plus className="w-5 h-5" /> Add deal
          </button>
        )}
      </div>
      {deals.length > 0 && (
        <div className="mt-2 pt-2 border-t border-white/5 text-xs text-muted text-center px-2">
          {formatCurrency(stageTotal(id), true)} total
        </div>
      )}
    </div>
  );
}

export default function PipelinePage() {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [addModal, setAddModal] = useState<DealStage | null>(null);
  const [newDeal, setNewDeal] = useState({ title: "", customerName: "", value: "", probability: "50", expectedClose: "" });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const byStage = (stage: DealStage) => deals.filter(d => d.stage === stage);
  const stageTotal = (stage: DealStage) => byStage(stage).reduce((a, d) => a + d.value, 0);

  const addDeal = () => {
    if (!newDeal.title || !addModal) return;
    const d: Deal = {
      id: `d${Date.now()}`, title: newDeal.title, customerId: "c1", customerName: newDeal.customerName || "Unknown",
      value: Number(newDeal.value) || 0, stage: addModal, probability: Number(newDeal.probability),
      expectedClose: newDeal.expectedClose || new Date().toISOString().split("T")[0],
      assignedTo: "u1", priority: "medium", tags: [], notes: "",
      createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    setDeals(ds => [...ds, d]);
    setNewDeal({ title: "", customerName: "", value: "", probability: "50", expectedClose: "" });
    setAddModal(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const dealId = active.id as string;
    const newStage = over.id as DealStage;
    
    setDeals(current => current.map(deal => {
      if (deal.id === dealId && deal.stage !== newStage) {
        return { ...deal, stage: newStage };
      }
      return deal;
    }));
  };

  const pipelineValue = deals.filter(d => !["closed_won", "closed_lost"].includes(d.stage)).reduce((a, d) => a + d.value, 0);
  const wonValue = deals.filter(d => d.stage === "closed_won").reduce((a, d) => a + d.value, 0);

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Sales Pipeline</h1>
          <p className="text-muted text-sm mt-1">{deals.length} deals · Pipeline: {formatCurrency(pipelineValue, true)} · Won: {formatCurrency(wonValue, true)}</p>
        </div>
      </motion.div>

      {/* Stage Stats */}
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-2">
        {STAGES.map(({ id, label, color }) => (
          <motion.div key={id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-xl p-3 border border-white/5 text-center">
            <p className="text-xs text-muted mb-1">{label}</p>
            <p className="text-sm font-bold text-white">{formatCurrency(stageTotal(id), true)}</p>
            <p className="text-xs text-muted">{byStage(id).length} deals</p>
            <div className="w-full h-0.5 rounded-full mt-2" style={{ backgroundColor: color + "40" }}>
              <div className="h-full rounded-full" style={{ backgroundColor: color, width: `${byStage(id).length ? 100 : 0}%` }} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Kanban Board */}
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar pt-2">
          {STAGES.map(({ id, label, color }) => (
            <DroppableColumn 
              key={id} 
              id={id} 
              label={label} 
              color={color} 
              deals={byStage(id)} 
              onAdd={setAddModal} 
              onDeleteDeal={(id: string) => setDeals(ds => ds.filter(d => d.id !== id))}
              stageTotal={stageTotal}
            />
          ))}
        </div>
      </DndContext>

      <Modal open={addModal !== null} onClose={() => setAddModal(null)} title={`Add Deal to ${STAGES.find(s => s.id === addModal)?.label}`} size="sm">
        <div className="space-y-4">
          {[["title", "Deal Title"], ["customerName", "Customer Name"], ["value", "Value ($)"], ["expectedClose", "Expected Close Date"]].map(([k, label]) => (
            <div key={k}>
              <label className="block text-xs text-muted mb-1.5">{label}</label>
              <input type={k === "value" ? "number" : k === "expectedClose" ? "date" : "text"}
                value={(newDeal as any)[k]} onChange={e => setNewDeal(d => ({ ...d, [k]: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
            </div>
          ))}
          <div>
            <label className="block text-xs text-muted mb-1.5">Win Probability: {newDeal.probability}%</label>
            <input type="range" min={0} max={100} value={newDeal.probability} onChange={e => setNewDeal(d => ({ ...d, probability: e.target.value }))}
              className="w-full accent-primary" />
          </div>
          <div className="flex gap-3">
            <button onClick={() => setAddModal(null)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-sm text-muted hover:bg-white/5 transition-colors">Cancel</button>
            <button onClick={addDeal} className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Add Deal</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
