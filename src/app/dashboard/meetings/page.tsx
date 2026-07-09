"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Video, Phone, MapPin, Calendar, Clock, CheckCircle2, XCircle, Edit2, Trash2 } from "lucide-react";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { formatDate, cn } from "@/lib/utils";
import { meetings as initialMeetings, teamMembers } from "@/lib/data";
import type { Meeting } from "@/lib/types";

const typeIcons = { video: <Video className="w-4 h-4" />, call: <Phone className="w-4 h-4" />, in_person: <MapPin className="w-4 h-4" /> };
const statusColors = { scheduled: "bg-accent/20 text-accent border-accent/30", completed: "bg-success/20 text-success border-success/30", cancelled: "bg-danger/20 text-danger border-danger/30" };

function MeetingCard({ m, onDelete }: { m: Meeting; onDelete: () => void }) {
  const isPast = new Date(`${m.date}T${m.startTime}`) < new Date();
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center", m.type === "video" ? "bg-primary/20 text-primary" : m.type === "call" ? "bg-accent/20 text-accent" : "bg-secondary/20 text-secondary-400")}>
            {typeIcons[m.type]}
          </div>
          <div>
            <h3 className="font-medium text-white text-sm">{m.title}</h3>
            <p className="text-xs text-muted capitalize">{m.type.replace("_", " ")}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("text-xs px-2 py-0.5 rounded-lg border capitalize", statusColors[m.status])}>{m.status}</span>
          <button onClick={onDelete} className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded hover:bg-danger/20 flex items-center justify-center">
            <Trash2 className="w-3 h-3 text-muted" />
          </button>
        </div>
      </div>
      {m.description && <p className="text-xs text-muted mb-3">{m.description}</p>}
      <div className="flex items-center gap-4 mb-3 text-xs text-muted">
        <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" />{formatDate(m.date, { month: "long", day: "numeric" })}</span>
        <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{m.startTime} – {m.endTime}</span>
      </div>
      {m.relatedTo && <p className="text-xs text-muted mb-3">Re: {m.relatedTo.name}</p>}
      <div className="flex items-center justify-between">
        <AvatarGroup names={m.attendees.map(id => teamMembers.find(t => t.id === id)?.name || id)} max={3} />
        {m.meetingLink && (
          <a href={m.meetingLink} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 transition-colors bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20">
            <Video className="w-3 h-3" /> Join Meeting
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>(initialMeetings);
  const [addModal, setAddModal] = useState(false);
  const [filter, setFilter] = useState("all");
  const [newMeeting, setNewMeeting] = useState({ title: "", description: "", date: "", startTime: "", endTime: "", type: "video" as Meeting["type"], meetingLink: "" });

  const filtered = meetings.filter(m => filter === "all" || m.status === filter);

  const addMeeting = () => {
    if (!newMeeting.title) return;
    const m: Meeting = { ...newMeeting, id: `m${Date.now()}`, attendees: ["u1"], status: "scheduled", createdAt: new Date().toISOString() };
    setMeetings(ms => [m, ...ms]);
    setNewMeeting({ title: "", description: "", date: "", startTime: "", endTime: "", type: "video", meetingLink: "" });
    setAddModal(false);
  };

  const upcoming = filtered.filter(m => m.status === "scheduled");
  const past = filtered.filter(m => m.status !== "scheduled");

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Meetings</h1>
          <p className="text-muted text-sm mt-1">{meetings.filter(m => m.status === "scheduled").length} upcoming · {meetings.filter(m => m.status === "completed").length} completed</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-glow-sm">
          <Plus className="w-4 h-4" /> Schedule Meeting
        </motion.button>
      </motion.div>

      <div className="flex gap-2">
        {["all", "scheduled", "completed", "cancelled"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={cn("px-3 py-1.5 rounded-lg text-sm capitalize transition-colors", filter === f ? "bg-primary/20 text-primary border border-primary/30" : "text-muted hover:text-white hover:bg-white/5")}>
            {f}
          </button>
        ))}
      </div>

      {upcoming.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-muted mb-3 uppercase tracking-wider">Upcoming</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {upcoming.map(m => <MeetingCard key={m.id} m={m} onDelete={() => setMeetings(ms => ms.filter(x => x.id !== m.id))} />)}
          </div>
        </div>
      )}
      {past.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-muted mb-3 uppercase tracking-wider">Past</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 opacity-70">
            {past.map(m => <MeetingCard key={m.id} m={m} onDelete={() => setMeetings(ms => ms.filter(x => x.id !== m.id))} />)}
          </div>
        </div>
      )}

      <Modal open={addModal} onClose={() => setAddModal(false)} title="Schedule Meeting" size="md">
        <div className="space-y-4">
          {[["title", "Meeting Title"], ["description", "Description (optional)"]].map(([k, label]) => (
            <div key={k}>
              <label className="block text-xs text-muted mb-1.5">{label}</label>
              <input value={(newMeeting as any)[k]} onChange={e => setNewMeeting(m => ({ ...m, [k]: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
            </div>
          ))}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-muted mb-1.5">Date</label>
              <input type="date" value={newMeeting.date} onChange={e => setNewMeeting(m => ({ ...m, date: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none" />
            </div>
            <div>
              <label className="block text-xs text-muted mb-1.5">Start</label>
              <input type="time" value={newMeeting.startTime} onChange={e => setNewMeeting(m => ({ ...m, startTime: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none" />
            </div>
            <div>
              <label className="block text-xs text-muted mb-1.5">End</label>
              <input type="time" value={newMeeting.endTime} onChange={e => setNewMeeting(m => ({ ...m, endTime: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-muted mb-1.5">Type</label>
              <select value={newMeeting.type} onChange={e => setNewMeeting(m => ({ ...m, type: e.target.value as Meeting["type"] }))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none appearance-none">
                {["video", "call", "in_person"].map(t => <option key={t} value={t} className="bg-[#182235] capitalize">{t.replace("_", " ")}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-muted mb-1.5">Meeting Link</label>
              <input value={newMeeting.meetingLink} onChange={e => setNewMeeting(m => ({ ...m, meetingLink: e.target.value }))}
                placeholder="https://..." className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-muted outline-none" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setAddModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-sm text-muted hover:bg-white/5 transition-colors">Cancel</button>
            <button onClick={addMeeting} className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Schedule</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
