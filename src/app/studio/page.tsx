"use client";

import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import ScoreRing from "@/components/ui/ScoreRing";
import { novels, formatNumber, getStageStatusColor } from "@/lib/demo-data";
import {
  Sparkles, Play, Pause, RotateCcw, CheckCircle2, Circle,
  AlertCircle, Clock, Cpu, DollarSign, FileText, Activity
} from "lucide-react";
import clsx from "clsx";

const novel = novels[0]; // The Quantum Garden

const logs = [
  { time: "14:32:01", level: "info", message: "Starting prose generation for Chapter 18..." },
  { time: "14:32:03", level: "info", message: "Model: DeepSeek R1 | Temperature: 0.7 | Max tokens: 4096" },
  { time: "14:32:15", level: "success", message: "Scene 1 generated: 1,247 words (The Discovery)" },
  { time: "14:32:28", level: "info", message: "Applying voice consistency check..." },
  { time: "14:32:31", level: "success", message: "Voice score: 92/100 — passes threshold" },
  { time: "14:32:45", level: "info", message: "Scene 2 generation in progress..." },
  { time: "14:33:02", level: "warning", message: "Token usage approaching batch limit (87%)" },
  { time: "14:33:15", level: "success", message: "Scene 2 generated: 1,108 words (The Confrontation)" },
  { time: "14:33:20", level: "info", message: "Running narrative continuity check with Claude Opus..." },
  { time: "14:33:35", level: "success", message: "Continuity score: 96/100 — excellent" },
];

export default function StudioPage() {
  return (
    <AppShell>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
              Generation Studio
            </h1>
            <Badge variant="accent">
              <Sparkles className="w-3 h-3" />
              Live
            </Badge>
          </div>
          <p className="text-sm text-muted">{novel.title} — {novel.pipelinePreset} Pipeline</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-xl bg-white/5 border border-border text-muted hover:text-foreground transition-colors">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button className="p-2.5 rounded-xl bg-white/5 border border-border text-muted hover:text-foreground transition-colors">
            <Pause className="w-4 h-4" />
          </button>
          <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Play className="w-4 h-4" />
            Resume
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Pipeline Stages (left 2 cols) */}
        <div className="col-span-2 space-y-6">
          {/* Overall Progress */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold">Pipeline Progress</h2>
                <p className="text-xs text-muted mt-0.5">Stage 6 of 10 — Prose Generation</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold gradient-text">{novel.progress}%</div>
                <div className="text-xs text-muted">overall</div>
              </div>
            </div>
            <ProgressBar value={novel.progress} size="lg" />
          </div>

          {/* Stage list */}
          <div className="glass-card divide-y divide-border-subtle">
            {novel.stages.map((stage, i) => {
              const StatusIcon = stage.status === "completed" ? CheckCircle2 :
                stage.status === "active" ? Activity :
                stage.status === "failed" ? AlertCircle : Circle;
              return (
                <div
                  key={stage.name}
                  className={clsx(
                    "flex items-center gap-4 px-5 py-4 transition-colors",
                    stage.status === "active" && "bg-accent/5"
                  )}
                >
                  <StatusIcon className={clsx("w-5 h-5 shrink-0", getStageStatusColor(stage.status))} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{stage.label}</span>
                      {stage.status === "active" && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-accent">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                          Running
                        </span>
                      )}
                    </div>
                    {stage.status !== "pending" && (
                      <div className="flex items-center gap-4 mt-1 text-xs text-muted">
                        {stage.duration && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {stage.duration}
                          </span>
                        )}
                        {stage.tokensUsed ? (
                          <span className="flex items-center gap-1">
                            <Cpu className="w-3 h-3" />
                            {formatNumber(stage.tokensUsed)} tokens
                          </span>
                        ) : null}
                        {stage.cost ? (
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            ${stage.cost}
                          </span>
                        ) : null}
                      </div>
                    )}
                  </div>
                  <div className="w-24 shrink-0">
                    <ProgressBar
                      value={stage.progress}
                      size="sm"
                      color={stage.status === "completed" ? "success" : stage.status === "active" ? "accent" : stage.status === "failed" ? "danger" : "accent"}
                    />
                  </div>
                  <span className="text-xs text-muted w-10 text-right">{stage.progress}%</span>
                </div>
              );
            })}
          </div>

          {/* Logs */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-muted" />
              Stage Logs
            </h3>
            <div className="bg-black/40 rounded-xl p-4 font-mono text-xs space-y-1.5 max-h-64 overflow-y-auto">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-muted shrink-0">{log.time}</span>
                  <span className={clsx(
                    "shrink-0 w-16",
                    log.level === "success" ? "text-emerald-400" :
                    log.level === "warning" ? "text-amber-400" :
                    log.level === "error" ? "text-red-400" : "text-muted"
                  )}>
                    [{log.level}]
                  </span>
                  <span className="text-foreground/80">{log.message}</span>
                </div>
              ))}
              <div className="flex gap-3 animate-pulse">
                <span className="text-muted">14:33:42</span>
                <span className="text-muted w-16">[info]</span>
                <span className="text-accent">Processing scene 3...</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Quality Score */}
          <div className="glass-card p-5 text-center">
            <h3 className="text-xs font-medium text-muted mb-3">Quality Score</h3>
            <ScoreRing score={novel.qualityScore} size={100} strokeWidth={8} />
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-emerald-400 font-bold">92</div>
                <div className="text-muted">Coherence</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-violet-400 font-bold">88</div>
                <div className="text-muted">Voice</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-amber-400 font-bold">84</div>
                <div className="text-muted">Pacing</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2">
                <div className="text-blue-400 font-bold">91</div>
                <div className="text-muted">Grammar</div>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Session Metrics</h3>
            <div className="space-y-3">
              {[
                { label: "Words Generated", value: formatNumber(novel.wordCount), color: "text-foreground" },
                { label: "Tokens Used", value: "347K", color: "text-violet-400" },
                { label: "Total Cost", value: "$8.42", color: "text-amber-400" },
                { label: "Elapsed Time", value: "4h 12m", color: "text-blue-400" },
                { label: "Avg Words/Min", value: "215", color: "text-emerald-400" },
              ].map(m => (
                <div key={m.label} className="flex items-center justify-between">
                  <span className="text-xs text-muted">{m.label}</span>
                  <span className={clsx("text-sm font-semibold", m.color)}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Model Routing */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Model Routing</h3>
            <div className="space-y-2">
              {Object.entries(novel.modelRouting).map(([role, model]) => (
                <div key={role} className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                  <span className="text-xs text-muted capitalize">{role}</span>
                  <span className="text-xs font-medium">{model}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Chapter Progress</h3>
            <div className="text-center mb-3">
              <span className="text-3xl font-bold">{novel.chapters}</span>
              <span className="text-muted text-sm"> / {novel.targetChapters}</span>
            </div>
            <ProgressBar value={novel.chapters} max={novel.targetChapters} size="sm" color="success" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
