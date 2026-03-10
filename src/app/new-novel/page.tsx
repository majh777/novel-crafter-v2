"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { genres, pipelinePresets, modelOptions } from "@/lib/demo-data";
import {
  Wand2, ChevronRight, BookOpen, Feather, Palette, Cpu,
  Rocket, Check, Sparkles
} from "lucide-react";
import clsx from "clsx";

const steps = [
  { icon: BookOpen, label: "Concept" },
  { icon: Feather, label: "Voice & Style" },
  { icon: Palette, label: "Pipeline" },
  { icon: Cpu, label: "Model Routing" },
  { icon: Rocket, label: "Launch" },
];

const voiceOptions = [
  { id: "literary", name: "Literary", desc: "Rich, layered prose with thematic depth" },
  { id: "cinematic", name: "Cinematic", desc: "Visual, fast-paced, screenplay-like" },
  { id: "lyrical", name: "Lyrical", desc: "Poetic, rhythm-focused, musical language" },
  { id: "minimalist", name: "Minimalist", desc: "Clean, sparse, Hemingway-inspired" },
  { id: "pulp", name: "Pulp", desc: "Bold, energetic, page-turner style" },
  { id: "literary-thriller", name: "Literary Thriller", desc: "Intelligent suspense with literary craft" },
];

const lengthOptions = [
  { value: 40000, label: "Novella", desc: "40K words" },
  { value: 70000, label: "Standard Novel", desc: "70K words" },
  { value: 100000, label: "Epic Novel", desc: "100K words" },
  { value: 150000, label: "Saga", desc: "150K+ words" },
];

export default function NewNovelPage() {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState("");
  const [concept, setConcept] = useState("");
  const [genre, setGenre] = useState("");
  const [voice, setVoice] = useState("");
  const [targetLength, setTargetLength] = useState(70000);
  const [preset, setPreset] = useState("");
  const [models, setModels] = useState({ planning: "claude-opus", prose: "deepseek-r1", review: "gpt-4o" });
  const [launched, setLaunched] = useState(false);

  const canProgress = () => {
    if (step === 0) return title && concept && genre;
    if (step === 1) return voice && targetLength;
    if (step === 2) return preset;
    if (step === 3) return models.planning && models.prose && models.review;
    return true;
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-4">
            <Wand2 className="w-3 h-3" />
            Novel Creation Wizard
          </div>
          <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Bring Your Story to Life
          </h1>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="flex items-center gap-2">
                <button
                  onClick={() => i <= step && setStep(i)}
                  className={clsx(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all",
                    i < step ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20" :
                    i === step ? "bg-accent/10 text-accent border border-accent/20" :
                    "bg-white/5 text-muted border border-transparent"
                  )}
                >
                  {i < step ? <Check className="w-3 h-3" /> : <Icon className="w-3 h-3" />}
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {i < steps.length - 1 && <ChevronRight className="w-3 h-3 text-muted/30" />}
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="glass-card p-8 animate-fade-in" key={step}>
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Novel Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="The Quantum Garden"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-sm focus:outline-none focus:border-accent/50 transition-colors placeholder:text-muted/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Core Concept</label>
                <textarea
                  value={concept}
                  onChange={e => setConcept(e.target.value)}
                  placeholder="A quantum physicist discovers that her grandmother's garden exists simultaneously in multiple parallel universes, and begins to explore the connections between botanical growth and quantum mechanics..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-border text-sm focus:outline-none focus:border-accent/50 transition-colors placeholder:text-muted/50 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-3">Genre</label>
                <div className="grid grid-cols-3 gap-2">
                  {genres.map(g => (
                    <button
                      key={g}
                      onClick={() => setGenre(g)}
                      className={clsx(
                        "px-3 py-2.5 rounded-xl text-xs font-medium border transition-all",
                        genre === g
                          ? "bg-accent/10 border-accent/30 text-accent"
                          : "bg-white/5 border-border text-muted hover:text-foreground hover:border-border"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Narrative Voice</label>
                <div className="grid grid-cols-2 gap-3">
                  {voiceOptions.map(v => (
                    <button
                      key={v.id}
                      onClick={() => setVoice(v.id)}
                      className={clsx(
                        "text-left p-4 rounded-xl border transition-all",
                        voice === v.id
                          ? "bg-accent/10 border-accent/30"
                          : "bg-white/5 border-border hover:border-border"
                      )}
                    >
                      <div className="text-sm font-medium">{v.name}</div>
                      <div className="text-xs text-muted mt-1">{v.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-3">Target Length</label>
                <div className="grid grid-cols-4 gap-3">
                  {lengthOptions.map(l => (
                    <button
                      key={l.value}
                      onClick={() => setTargetLength(l.value)}
                      className={clsx(
                        "p-4 rounded-xl border text-center transition-all",
                        targetLength === l.value
                          ? "bg-accent/10 border-accent/30"
                          : "bg-white/5 border-border hover:border-border"
                      )}
                    >
                      <div className="text-sm font-bold">{l.label}</div>
                      <div className="text-xs text-muted mt-1">{l.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <label className="block text-sm font-medium mb-3">Pipeline Preset</label>
              <div className="space-y-3">
                {pipelinePresets.map(p => (
                  <button
                    key={p.name}
                    onClick={() => setPreset(p.name)}
                    className={clsx(
                      "w-full text-left p-5 rounded-xl border transition-all flex items-center justify-between",
                      preset === p.name
                        ? "bg-accent/10 border-accent/30"
                        : "bg-white/5 border-border hover:border-border"
                    )}
                  >
                    <div>
                      <div className="text-sm font-semibold">{p.name}</div>
                      <div className="text-xs text-muted mt-1">{p.description}</div>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      <div className="text-xs text-muted">{p.stages} stages</div>
                      <div className="text-xs text-accent mt-1">{p.estimatedTime}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              {(["planning", "prose", "review"] as const).map(role => (
                <div key={role}>
                  <label className="block text-sm font-medium mb-2 capitalize">
                    {role === "planning" ? "Planning & Structure" : role === "prose" ? "Prose Generation" : "Quality Review"} Model
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {modelOptions.map(m => (
                      <button
                        key={m.id}
                        onClick={() => setModels({ ...models, [role]: m.id })}
                        className={clsx(
                          "p-3 rounded-xl border text-left transition-all",
                          models[role] === m.id
                            ? "bg-accent/10 border-accent/30"
                            : "bg-white/5 border-border hover:border-border"
                        )}
                      >
                        <div className="text-xs font-semibold">{m.name}</div>
                        <div className="text-[10px] text-muted mt-0.5">{m.provider}</div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[10px] text-accent">{m.strength}</span>
                          <span className="text-[10px] text-muted">{m.cost}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 4 && !launched && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Ready to Launch</h3>
              <p className="text-sm text-muted mb-6 max-w-md mx-auto">
                Your novel pipeline is configured and ready. Click launch to begin the AI generation process.
              </p>
              <div className="glass-card p-4 text-left max-w-sm mx-auto mb-6 space-y-2 text-xs">
                <div className="flex justify-between"><span className="text-muted">Title:</span><span>{title || "Untitled"}</span></div>
                <div className="flex justify-between"><span className="text-muted">Genre:</span><span>{genre || "Not set"}</span></div>
                <div className="flex justify-between"><span className="text-muted">Voice:</span><span className="capitalize">{voice || "Not set"}</span></div>
                <div className="flex justify-between"><span className="text-muted">Length:</span><span>{(targetLength / 1000)}K words</span></div>
                <div className="flex justify-between"><span className="text-muted">Pipeline:</span><span>{preset || "Not set"}</span></div>
              </div>
              <button
                onClick={() => setLaunched(true)}
                className="inline-flex items-center gap-2 px-8 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white hover:opacity-90 transition-all shadow-lg shadow-accent/25"
              >
                <Sparkles className="w-4 h-4" />
                Launch Pipeline
              </button>
            </div>
          )}

          {step === 4 && launched && (
            <div className="text-center py-8 animate-fade-in">
              <div className="w-16 h-16 rounded-2xl bg-emerald-400/10 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-emerald-400">Pipeline Launched!</h3>
              <p className="text-sm text-muted mb-6">
                Your novel is now being crafted by our AI pipeline. Head to the Generation Studio to watch progress.
              </p>
              <a
                href="/studio"
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-xl bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all"
              >
                Open Generation Studio
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Navigation */}
        {step < 4 && (
          <div className="flex justify-between mt-6">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="px-5 py-2.5 text-sm rounded-xl border border-border text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Back
            </button>
            <button
              onClick={() => setStep(step + 1)}
              disabled={!canProgress()}
              className="px-5 py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-all shadow-lg shadow-accent/20"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
