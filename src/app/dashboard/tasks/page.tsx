"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, CheckCircle2, Clock, RotateCcw, CheckCheck, Trash2, Flag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Modal } from "@/components/ui/modal";
import { formatDate, cn, getPriorityColor } from "@/lib/utils";
import { tasks as initialTasks } from "@/lib/data";
import type { Task, TaskStatus, Priority } from "@/lib/types";

const COLUMNS: { id: TaskStatus; label: string; icon: React.ReactNode; color: string }[] = [
  { id: "todo", label: "To Do", icon: <Clock className="w-4 h-4" />, color: "text-muted" },
  { id: "in_progress", label: "In Progress", icon: <RotateCcw className="w-4 h-4" />, color: "text-accent" },
  { id: "review", label: "Review", icon: <CheckCircle2 className="w-4 h-4" />, color: "text-warning" },
  { id: "done", label: "Done", icon: <CheckCheck className="w-4 h-4" />, color: "text-success" },
];

function TaskCard({ task, onDelete, onMove }: { task: Task; onDelete: () => void; onMove: (status: TaskStatus) => void }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
      className="glass-card rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all group">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className={cn("text-sm font-medium leading-tight", task.status === "done" ? "line-through text-muted" : "text-white")}>{task.title}</h4>
        <button onClick={onDelete} className="opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5 rounded hover:bg-danger/20 flex items-center justify-center flex-shrink-0">
          <Trash2 className="w-3 h-3 text-muted" />
        </button>
      </div>
      {task.description && <p className="text-xs text-muted mb-3 line-clamp-2">{task.description}</p>}
      <div className="flex items-center gap-2 mb-3">
        <Badge label={task.priority} variant="priority" />
        {task.relatedTo && <span className="text-xs text-muted truncate">· {task.relatedTo.name}</span>}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Clock className="w-3 h-3" />
          <span className={cn(new Date(task.dueDate) < new Date() && task.status !== "done" ? "text-danger" : "")}>
            {formatDate(task.dueDate, { month: "short", day: "numeric" })}
          </span>
        </div>
        <select value={task.status} onChange={e => onMove(e.target.value as TaskStatus)}
          className="text-xs bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-muted outline-none appearance-none cursor-pointer hover:bg-white/10 transition-colors">
          {COLUMNS.map(c => <option key={c.id} value={c.id} className="bg-[#182235]">{c.label}</option>)}
        </select>
      </div>
    </motion.div>
  );
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [addModal, setAddModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium" as Priority, dueDate: "", status: "todo" as TaskStatus });

  const byStatus = (s: TaskStatus) => tasks.filter(t => t.status === s);
  const moveTask = (id: string, status: TaskStatus) => setTasks(ts => ts.map(t => t.id === id ? { ...t, status } : t));
  const deleteTask = (id: string) => setTasks(ts => ts.filter(t => t.id !== id));
  const addTask = () => {
    if (!newTask.title) return;
    setTasks(ts => [...ts, { ...newTask, id: `t${Date.now()}`, assignedTo: "u1", tags: [], createdAt: new Date().toISOString() }]);
    setNewTask({ title: "", description: "", priority: "medium", dueDate: "", status: "todo" });
    setAddModal(false);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Tasks</h1>
          <p className="text-muted text-sm mt-1">{tasks.filter(t => t.status !== "done").length} open · {tasks.filter(t => t.status === "done").length} completed</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-glow-sm">
          <Plus className="w-4 h-4" /> Add Task
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLUMNS.map(({ id, label, icon, color }) => (
          <div key={id} className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <span className={color}>{icon}</span>
              <span className="text-sm font-medium text-white">{label}</span>
              <span className="text-xs text-muted bg-white/5 px-1.5 py-0.5 rounded-full ml-auto">{byStatus(id).length}</span>
            </div>
            <div className="space-y-2 min-h-24">
              <AnimatePresence>
                {byStatus(id).map(t => (
                  <TaskCard key={t.id} task={t} onDelete={() => deleteTask(t.id)} onMove={status => moveTask(t.id, status)} />
                ))}
              </AnimatePresence>
              {byStatus(id).length === 0 && (
                <div className="border-2 border-dashed border-white/5 rounded-xl p-6 text-center text-xs text-muted">No tasks</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal open={addModal} onClose={() => setAddModal(false)} title="Add New Task" size="sm">
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-muted mb-1.5">Task Title</label>
            <input value={newTask.title} onChange={e => setNewTask(t => ({ ...t, title: e.target.value }))}
              placeholder="Enter task title..." className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors" />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">Description</label>
            <textarea value={newTask.description} onChange={e => setNewTask(t => ({ ...t, description: e.target.value }))} rows={2}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-muted mb-1.5">Priority</label>
              <select value={newTask.priority} onChange={e => setNewTask(t => ({ ...t, priority: e.target.value as Priority }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none appearance-none">
                {["low", "medium", "high", "urgent"].map(p => <option key={p} value={p} className="bg-[#182235] capitalize">{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-muted mb-1.5">Due Date</label>
              <input type="date" value={newTask.dueDate} onChange={e => setNewTask(t => ({ ...t, dueDate: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setAddModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-sm text-muted hover:bg-white/5 transition-colors">Cancel</button>
            <button onClick={addTask} className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Add Task</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
