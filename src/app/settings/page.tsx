"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import { modelOptions } from "@/lib/demo-data";
import {
  Settings, Cpu, Key, Palette, Bell, User, Shield, Globe,
  Save, Check, ChevronRight
} from "lucide-react";
import clsx from "clsx";

const tabs = [
  { id: "models", label: "Model Routing", icon: Cpu },
  { id: "api", label: "API Keys", icon: Key },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "account", label: "Account", icon: User },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("models");
  const [defaults, setDefaults] = useState({
    planning: "claude-opus",
    prose: "deepseek-r1",
    review: "gpt-4o",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Settings
          </h1>
          <p className="text-sm text-muted mt-1">Configure your studio preferences</p>
        </div>
        <button
          onClick={handleSave}
          className={clsx(
            "px-5 py-2.5 text-sm font-medium rounded-xl flex items-center gap-2 transition-all",
            saved
              ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
              : "bg-gradient-to-r from-accent to-accent-3 text-white hover:opacity-90 shadow-lg shadow-accent/20"
          )}
        >
          {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? "Saved" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <div className="space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all text-left",
                  activeTab === tab.id
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-foreground hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="col-span-3">
          {activeTab === "models" && (
            <div className="space-y-6 animate-fade-in">
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-1">Default Model Routing</h3>
                <p className="text-xs text-muted mb-6">
                  Configure which AI models handle each stage of your novel pipeline. These defaults
                  can be overridden per-project in the Novel Wizard.
                </p>

                {(["planning", "prose", "review"] as const).map(role => (
                  <div key={role} className="mb-6 last:mb-0">
                    <label className="block text-xs font-medium text-muted uppercase tracking-wide mb-3">
                      {role === "planning" ? "Planning & Structure" : role === "prose" ? "Prose Generation" : "Quality Review"}
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {modelOptions.map(model => (
                        <button
                          key={model.id}
                          onClick={() => setDefaults({ ...defaults, [role]: model.id })}
                          className={clsx(
                            "p-4 rounded-xl border text-left transition-all",
                            defaults[role] === model.id
                              ? "bg-accent/10 border-accent/30 ring-1 ring-accent/20"
                              : "bg-white/5 border-border hover:border-border"
                          )}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold">{model.name}</span>
                            {defaults[role] === model.id && (
                              <Check className="w-3 h-3 text-accent" />
                            )}
                          </div>
                          <div className="text-xs text-muted mb-2">{model.provider}</div>
                          <div className="flex items-center justify-between">
                            <Badge variant="accent">{model.strength}</Badge>
                            <span className="text-xs text-muted">{model.cost}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-1">Advanced Model Settings</h3>
                <p className="text-xs text-muted mb-4">Fine-tune generation parameters</p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Temperature (Prose)", value: "0.7", desc: "Higher = more creative" },
                    { label: "Temperature (Planning)", value: "0.3", desc: "Lower = more focused" },
                    { label: "Max Tokens per Scene", value: "4096", desc: "Per generation call" },
                    { label: "Quality Threshold", value: "80", desc: "Min score to auto-approve" },
                    { label: "Retry Limit", value: "3", desc: "Auto-retries on low quality" },
                    { label: "Batch Size", value: "5", desc: "Scenes per batch" },
                  ].map(setting => (
                    <div key={setting.label} className="p-3 rounded-xl bg-white/5 border border-border">
                      <label className="block text-xs font-medium mb-1">{setting.label}</label>
                      <input
                        type="text"
                        defaultValue={setting.value}
                        className="w-full px-3 py-2 rounded-lg bg-black/30 border border-border text-sm focus:outline-none focus:border-accent/50 transition-colors"
                      />
                      <p className="text-[10px] text-muted mt-1">{setting.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div className="space-y-6 animate-fade-in">
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-1">API Keys</h3>
                <p className="text-xs text-muted mb-6">
                  Manage your API keys for each AI provider. Keys are encrypted at rest.
                </p>
                <div className="space-y-4">
                  {[
                    { provider: "Anthropic (Claude)", status: "connected", key: "sk-ant-...7x9z" },
                    { provider: "DeepSeek", status: "connected", key: "dk-...4m2p" },
                    { provider: "OpenAI (GPT)", status: "connected", key: "sk-...8k3n" },
                    { provider: "Google (Gemini)", status: "not set", key: "" },
                  ].map(api => (
                    <div key={api.provider} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-border">
                      <div className="flex items-center gap-3">
                        <Shield className={clsx(
                          "w-5 h-5",
                          api.status === "connected" ? "text-emerald-400" : "text-muted"
                        )} />
                        <div>
                          <div className="text-sm font-medium">{api.provider}</div>
                          <div className="text-xs text-muted mt-0.5">
                            {api.key || "No key configured"}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={api.status === "connected" ? "success" : "muted"}>
                          {api.status}
                        </Badge>
                        <button className="text-xs text-accent hover:text-accent/80 transition-colors">
                          {api.status === "connected" ? "Update" : "Add Key"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-6 animate-fade-in">
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-4">Theme</h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { name: "Dark", desc: "Default dark luxury theme", active: true, bg: "bg-zinc-900" },
                    { name: "Midnight", desc: "Deep blue-black variant", active: false, bg: "bg-slate-900" },
                    { name: "Obsidian", desc: "Pure black OLED theme", active: false, bg: "bg-black" },
                  ].map(theme => (
                    <button
                      key={theme.name}
                      className={clsx(
                        "p-4 rounded-xl border text-left transition-all",
                        theme.active ? "border-accent/30 ring-1 ring-accent/20" : "border-border hover:border-border"
                      )}
                    >
                      <div className={clsx("w-full h-20 rounded-lg mb-3 border border-white/5", theme.bg)} />
                      <div className="text-sm font-medium">{theme.name}</div>
                      <div className="text-xs text-muted mt-0.5">{theme.desc}</div>
                      {theme.active && <Badge variant="accent" className="mt-2">Active</Badge>}
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-4">Reader Settings</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Default Font Size", value: "16px" },
                    { label: "Line Height", value: "1.8" },
                    { label: "Max Width", value: "680px" },
                    { label: "Font Family", value: "System Sans" },
                  ].map(s => (
                    <div key={s.label} className="p-3 rounded-xl bg-white/5 border border-border">
                      <label className="block text-xs font-medium mb-1">{s.label}</label>
                      <input
                        type="text"
                        defaultValue={s.value}
                        className="w-full px-3 py-2 rounded-lg bg-black/30 border border-border text-sm focus:outline-none focus:border-accent/50 transition-colors"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="glass-card p-6 animate-fade-in">
              <h3 className="text-sm font-semibold mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: "Pipeline completion", desc: "Notify when a generation pipeline finishes", enabled: true },
                  { label: "Quality alerts", desc: "Alert when a chapter scores below threshold", enabled: true },
                  { label: "Stage failures", desc: "Notify on generation stage errors", enabled: true },
                  { label: "Export ready", desc: "Notify when exports are ready to download", enabled: false },
                  { label: "Weekly summary", desc: "Weekly digest of creative output", enabled: true },
                ].map(n => (
                  <div key={n.label} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-border">
                    <div>
                      <div className="text-sm font-medium">{n.label}</div>
                      <div className="text-xs text-muted mt-0.5">{n.desc}</div>
                    </div>
                    <div className={clsx(
                      "w-10 h-6 rounded-full relative cursor-pointer transition-colors",
                      n.enabled ? "bg-accent" : "bg-zinc-700"
                    )}>
                      <div className={clsx(
                        "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform",
                        n.enabled ? "left-5" : "left-1"
                      )} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "account" && (
            <div className="space-y-6 animate-fade-in">
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-4">Account Information</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-2 to-accent-3 flex items-center justify-center text-2xl font-bold text-white">
                    A
                  </div>
                  <div>
                    <div className="text-lg font-semibold">Alex Mbiam</div>
                    <div className="text-sm text-muted">alex@novelcrafter.studio</div>
                    <Badge variant="accent" className="mt-1">Pro Plan</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Display Name", value: "Alex Mbiam" },
                    { label: "Email", value: "alex@novelcrafter.studio" },
                    { label: "Timezone", value: "Asia/Dubai (GMT+4)" },
                    { label: "Language", value: "English" },
                  ].map(f => (
                    <div key={f.label} className="p-3 rounded-xl bg-white/5 border border-border">
                      <label className="block text-xs font-medium mb-1">{f.label}</label>
                      <input
                        type="text"
                        defaultValue={f.value}
                        className="w-full px-3 py-2 rounded-lg bg-black/30 border border-border text-sm focus:outline-none focus:border-accent/50 transition-colors"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold mb-1">Subscription</h3>
                <p className="text-xs text-muted mb-4">Current plan and usage</p>
                <div className="p-4 rounded-xl border border-accent/20 bg-accent/5 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold gradient-text">Pro Plan</div>
                      <div className="text-xs text-muted mt-0.5">Unlimited novels, all models, priority generation</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">$49<span className="text-xs text-muted font-normal">/mo</span></div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: "Novels This Month", value: "3 / ∞" },
                    { label: "Token Budget", value: "82% used" },
                    { label: "Next Billing", value: "Apr 1, 2026" },
                  ].map(s => (
                    <div key={s.label} className="p-3 rounded-lg bg-white/5">
                      <div className="text-sm font-semibold">{s.value}</div>
                      <div className="text-[10px] text-muted mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
