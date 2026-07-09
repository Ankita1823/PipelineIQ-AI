"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, CreditCard, Users, Plug, Save, Check } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { currentUser, teamMembers } from "@/lib/data";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "team", label: "Team", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "integrations", label: "Integrations", icon: Plug },
];

const integrations = [
  { name: "Google Calendar", desc: "Sync meetings and events", connected: true, icon: "📅" },
  { name: "Slack", desc: "Get deal notifications in Slack", connected: true, icon: "💬" },
  { name: "HubSpot", desc: "Sync contacts and companies", connected: false, icon: "🟠" },
  { name: "Zapier", desc: "Automate workflows", connected: false, icon: "⚡" },
  { name: "Zoom", desc: "Create Zoom links for meetings", connected: true, icon: "📹" },
  { name: "Stripe", desc: "Track payment events", connected: false, icon: "💳" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-muted text-sm mt-1">Manage your account, team, and integrations</p>
      </motion.div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
          className="w-48 flex-shrink-0 space-y-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left",
                activeTab === id ? "bg-primary/15 text-primary border border-primary/20" : "text-muted hover:text-white hover:bg-white/5")}>
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
          className="flex-1 glass-card rounded-2xl p-6 border border-white/5">

          {activeTab === "profile" && (
            <div className="space-y-6">
              <h2 className="font-semibold text-white text-lg">Profile Settings</h2>
              <div className="flex items-center gap-4">
                <Avatar name={currentUser.name} size="xl" />
                <div>
                  <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white hover:bg-white/10 transition-colors">Change Photo</button>
                  <p className="text-xs text-muted mt-1">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[["Full Name", currentUser.name], ["Email", currentUser.email], ["Department", currentUser.department || "Sales"], ["Role", currentUser.role]].map(([label, value]) => (
                  <div key={label as string}>
                    <label className="block text-xs text-muted mb-1.5">{label}</label>
                    <input defaultValue={value as string}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs text-muted mb-1.5">Bio</label>
                <textarea rows={3} placeholder="Tell your team about yourself..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-muted outline-none focus:border-primary/50 transition-colors resize-none" />
              </div>
            </div>
          )}

          {activeTab === "team" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-white text-lg">Team Members</h2>
                <button className="px-4 py-2 rounded-xl bg-primary/20 text-primary border border-primary/30 text-sm font-medium hover:bg-primary/30 transition-colors">Invite Member</button>
              </div>
              <div className="space-y-3">
                {teamMembers.map((m) => (
                  <div key={m.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                    <Avatar name={m.name} size="md" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{m.name}</p>
                      <p className="text-xs text-muted">{m.email}</p>
                    </div>
                    <select defaultValue={m.role} className="bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-muted outline-none appearance-none capitalize hover:bg-white/10 transition-colors">
                      {["admin", "manager", "sales_rep", "viewer"].map(r => <option key={r} value={r} className="bg-[#182235] capitalize">{r.replace("_", " ")}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <h2 className="font-semibold text-white text-lg">Notification Preferences</h2>
              {[
                ["Deal Updates", "Get notified when deals change stage"],
                ["New Leads", "Get notified when new leads are assigned to you"],
                ["Meeting Reminders", "30 minute reminder before meetings"],
                ["Task Due Dates", "Get reminded about upcoming task deadlines"],
                ["AI Insights", "Receive AI-generated suggestions and alerts"],
                ["Weekly Report", "Get a weekly summary every Monday morning"],
              ].map(([label, desc]) => (
                <div key={label as string} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-white">{label}</p>
                    <p className="text-xs text-muted">{desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <h2 className="font-semibold text-white text-lg">Security</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-muted mb-1.5">Current Password</label>
                  <input type="password" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">New Password</label>
                  <input type="password" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">Confirm New Password</label>
                  <input type="password" className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-primary/50 transition-colors" />
                </div>
                <div className="p-4 rounded-xl bg-white/3 border border-white/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                      <p className="text-xs text-muted mt-0.5">Add an extra layer of security</p>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-xs font-medium hover:bg-primary/30 transition-colors">Enable 2FA</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="space-y-6">
              <h2 className="font-semibold text-white text-lg">Billing</h2>
              <div className="p-5 rounded-2xl border border-primary/30 bg-primary/5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-white">Pro Plan</span>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">Active</span>
                </div>
                <p className="text-2xl font-bold text-white">$79<span className="text-sm text-muted font-normal">/month</span></p>
                <p className="text-xs text-muted mt-1">Up to 10 seats · Unlimited deals · AI features</p>
                <button className="mt-4 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Upgrade to Enterprise</button>
              </div>
              <div>
                <h3 className="text-sm font-medium text-white mb-3">Payment Method</h3>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-10 h-7 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-xs text-white font-bold">VISA</div>
                  <div>
                    <p className="text-sm text-white">•••• •••• •••• 4242</p>
                    <p className="text-xs text-muted">Expires 12/26</p>
                  </div>
                  <button className="ml-auto text-xs text-primary hover:underline">Update</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="space-y-6">
              <h2 className="font-semibold text-white text-lg">Integrations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrations.map(({ name, desc, connected, icon }) => (
                  <div key={name} className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
                    <span className="text-2xl">{icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{name}</p>
                      <p className="text-xs text-muted">{desc}</p>
                    </div>
                    <button className={cn("px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex-shrink-0",
                      connected ? "bg-success/20 text-success border border-success/30 hover:bg-danger/20 hover:text-danger hover:border-danger/30" : "bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30")}>
                      {connected ? "Connected" : "Connect"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save Button */}
          {activeTab !== "integrations" && activeTab !== "team" && (
            <div className="mt-6 pt-6 border-t border-white/5 flex justify-end">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleSave}
                className={cn("flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all",
                  saved ? "bg-success text-white" : "bg-primary text-white hover:bg-primary/90 shadow-glow-sm")}>
                {saved ? <><Check className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Changes</>}
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
