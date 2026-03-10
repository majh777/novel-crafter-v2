"use client";

import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import ScoreRing from "@/components/ui/ScoreRing";
import { novels, chapters } from "@/lib/demo-data";
import {
  Shield, CheckCircle2, AlertTriangle, XCircle, TrendingUp,
  BookOpen, Feather, Clock, Zap
} from "lucide-react";
import clsx from "clsx";

const novel = novels[0];

const dimensions = [
  { name: "Narrative Coherence", score: 92, icon: BookOpen, desc: "Plot consistency, cause-effect chains, arc resolution", status: "pass" },
  { name: "Voice Consistency", score: 88, icon: Feather, desc: "Tonal uniformity, POV discipline, stylistic fidelity", status: "pass" },
  { name: "Pacing Analysis", score: 84, icon: Clock, desc: "Scene rhythm, tension curves, chapter balance", status: "warning" },
  { name: "Character Depth", score: 91, icon: Shield, desc: "Motivation clarity, dialogue authenticity, arc progression", status: "pass" },
  { name: "World Consistency", score: 89, icon: Zap, desc: "Internal logic, rule adherence, detail accuracy", status: "pass" },
  { name: "Grammar & Style", score: 95, icon: CheckCircle2, desc: "Sentence structure, word choice, readability", status: "pass" },
  { name: "Dialogue Quality", score: 86, icon: TrendingUp, desc: "Natural flow, character distinction, subtext depth", status: "pass" },
  { name: "Originality Index", score: 78, icon: AlertTriangle, desc: "Cliché detection, trope freshness, unique voice", status: "warning" },
];

const issues = [
  { severity: "warning", chapter: 12, desc: "Pacing dip detected — Chapter 12 has 40% less tension than surrounding chapters" },
  { severity: "warning", chapter: 15, desc: "Originality flag — The reveal in Scene 3 closely mirrors a common genre trope" },
  { severity: "info", chapter: 8, desc: "Strong moment — The greenhouse confrontation scores 98/100 for emotional impact" },
  { severity: "info", chapter: 3, desc: "Character voice — Elena's internal monologue is particularly distinctive in this chapter" },
  { severity: "warning", chapter: 18, desc: "Continuity note — Marcus references an event from Ch.5 with slightly different details" },
];

export default function QualityPage() {
  const overallScore = Math.round(dimensions.reduce((a, d) => a + d.score, 0) / dimensions.length);

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Quality & Readiness
          </h1>
          <p className="text-sm text-muted mt-1">{novel.title} — Publication Readiness Assessment</p>
        </div>
        <button className="px-4 py-2.5 text-xs rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white font-medium hover:opacity-90 transition-opacity">
          Re-run Assessment
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main content */}
        <div className="col-span-2 space-y-6">
          {/* Overall Score Card */}
          <div className="glass-card p-6 flex items-center gap-8">
            <ScoreRing score={overallScore} size={120} strokeWidth={10} />
            <div className="flex-1">
              <h2 className="text-lg font-semibold mb-1">Overall Readiness</h2>
              <p className="text-sm text-muted mb-3">
                {overallScore >= 90 ? "Publication ready — exceptional quality across all dimensions." :
                 overallScore >= 80 ? "Near ready — minor improvements recommended before publication." :
                 "Needs work — several dimensions require attention."}
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5 text-xs">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span className="text-muted">{dimensions.filter(d => d.status === "pass").length} passing</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  <AlertTriangle className="w-3 h-3 text-amber-400" />
                  <span className="text-muted">{dimensions.filter(d => d.status === "warning").length} warnings</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs">
                  <XCircle className="w-3 h-3 text-red-400" />
                  <span className="text-muted">{dimensions.filter(d => d.status === "fail").length} failures</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dimension Scores */}
          <div className="glass-card divide-y divide-border-subtle">
            <div className="px-5 py-3">
              <h3 className="text-sm font-semibold">Quality Dimensions</h3>
            </div>
            {dimensions.map(dim => {
              const Icon = dim.icon;
              return (
                <div key={dim.name} className="flex items-center gap-4 px-5 py-4">
                  <div className={clsx(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    dim.status === "pass" ? "bg-emerald-400/10 text-emerald-400" :
                    dim.status === "warning" ? "bg-amber-400/10 text-amber-400" :
                    "bg-red-400/10 text-red-400"
                  )}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{dim.name}</div>
                    <div className="text-xs text-muted mt-0.5">{dim.desc}</div>
                  </div>
                  <div className="w-32 shrink-0">
                    <ProgressBar
                      value={dim.score}
                      size="sm"
                      color={dim.score >= 90 ? "success" : dim.score >= 80 ? "accent" : dim.score >= 70 ? "warning" : "danger"}
                    />
                  </div>
                  <span className={clsx(
                    "text-sm font-bold w-8 text-right",
                    dim.score >= 90 ? "text-emerald-400" : dim.score >= 80 ? "text-violet-400" : "text-amber-400"
                  )}>
                    {dim.score}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Issues & Highlights */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-4">Issues & Highlights</h3>
            <div className="space-y-2">
              {issues.map((issue, i) => (
                <div
                  key={i}
                  className={clsx(
                    "flex items-start gap-3 p-3 rounded-xl border",
                    issue.severity === "warning" ? "bg-amber-400/5 border-amber-400/10" : "bg-emerald-400/5 border-emerald-400/10"
                  )}
                >
                  {issue.severity === "warning" ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant={issue.severity === "warning" ? "warning" : "success"}>Ch {issue.chapter}</Badge>
                    </div>
                    <p className="text-xs text-muted mt-1">{issue.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Chapter Scores Heatmap */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Chapter Quality Heatmap</h3>
            <div className="grid grid-cols-7 gap-1">
              {chapters.slice(0, 28).map(ch => {
                const score = ch.qualityScore;
                return (
                  <div
                    key={ch.id}
                    className={clsx(
                      "aspect-square rounded flex items-center justify-center text-[9px] font-medium",
                      score >= 90 ? "bg-emerald-400/20 text-emerald-400" :
                      score >= 80 ? "bg-violet-400/20 text-violet-400" :
                      score >= 70 ? "bg-amber-400/20 text-amber-400" :
                      score > 0 ? "bg-red-400/20 text-red-400" :
                      "bg-white/5 text-muted/30"
                    )}
                    title={`Ch ${ch.number}: ${score}`}
                  >
                    {ch.number}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-3 text-[10px] text-muted">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-emerald-400/20" /> 90+</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-violet-400/20" /> 80+</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-amber-400/20" /> 70+</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-red-400/20" /> &lt;70</span>
            </div>
          </div>

          {/* Readiness Checklist */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Publication Checklist</h3>
            <div className="space-y-2">
              {[
                { label: "All chapters generated", done: false },
                { label: "Quality score > 85", done: true },
                { label: "No critical issues", done: true },
                { label: "Cover selected", done: true },
                { label: "Metadata complete", done: true },
                { label: "Final review passed", done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={clsx(
                    "w-4 h-4 rounded border flex items-center justify-center shrink-0",
                    item.done ? "bg-emerald-400/20 border-emerald-400/30" : "border-border"
                  )}>
                    {item.done && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                  </div>
                  <span className={clsx("text-xs", item.done ? "text-foreground" : "text-muted")}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Word Distribution */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Word Count by Status</h3>
            <div className="space-y-3">
              {[
                { label: "Final", count: 36200, total: 54200, color: "success" as const },
                { label: "Edited", count: 11000, total: 54200, color: "accent" as const },
                { label: "Generated", count: 5800, total: 54200, color: "warning" as const },
                { label: "Draft", count: 1200, total: 54200, color: "danger" as const },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted">{item.label}</span>
                    <span>{(item.count / 1000).toFixed(1)}K</span>
                  </div>
                  <ProgressBar value={item.count} max={item.total} size="sm" color={item.color} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
