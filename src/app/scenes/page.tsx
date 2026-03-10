"use client";

import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import ScoreRing from "@/components/ui/ScoreRing";
import { chapters } from "@/lib/demo-data";
import {
  Layers, ChevronDown, ChevronRight, MapPin, User, Palette,
  FileText, Eye
} from "lucide-react";
import clsx from "clsx";
import { useState } from "react";

const statusVariant = (s: string) => {
  switch (s) {
    case "final": return "success" as const;
    case "edited": return "accent" as const;
    case "generated": return "warning" as const;
    default: return "muted" as const;
  }
};

export default function ScenesPage() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["ch-1", "ch-2"]));

  const toggle = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Scene Architect
          </h1>
          <p className="text-sm text-muted mt-1">The Quantum Garden — 28 chapters, 67 scenes</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-xs rounded-xl border border-border text-muted hover:text-foreground transition-colors">
            Collapse All
          </button>
          <button className="px-4 py-2 text-xs rounded-xl bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors">
            <Eye className="w-3 h-3 inline mr-1" />
            Timeline View
          </button>
        </div>
      </div>

      {/* Chapter Blueprint */}
      <div className="space-y-2 stagger-children">
        {chapters.map(chapter => {
          const isExpanded = expanded.has(chapter.id);
          return (
            <div key={chapter.id} className="glass-card overflow-hidden">
              {/* Chapter header */}
              <button
                onClick={() => toggle(chapter.id)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors text-left"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-muted shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted shrink-0" />
                )}
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold text-muted shrink-0">
                  {chapter.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">{chapter.title}</span>
                    <Badge variant={statusVariant(chapter.status)}>{chapter.status}</Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5 text-xs text-muted">
                    <span>{chapter.wordCount.toLocaleString()} / {chapter.targetWords.toLocaleString()} words</span>
                    <span>{chapter.scenes.length} scenes</span>
                  </div>
                </div>
                <div className="w-24 shrink-0">
                  <ProgressBar value={chapter.wordCount} max={chapter.targetWords} size="sm" color={chapter.status === "final" ? "success" : "accent"} />
                </div>
                <ScoreRing score={chapter.qualityScore} size={36} strokeWidth={3} />
              </button>

              {/* Scenes */}
              {isExpanded && (
                <div className="border-t border-border-subtle">
                  {chapter.scenes.map((scene, si) => (
                    <div
                      key={scene.id}
                      className={clsx(
                        "flex items-start gap-4 px-5 py-3 ml-12 border-l-2",
                        scene.status === "polished" ? "border-emerald-400/30" :
                        scene.status === "draft" ? "border-amber-400/30" :
                        "border-zinc-700/30"
                      )}
                    >
                      <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center text-[10px] font-medium text-muted shrink-0 mt-0.5">
                        {si + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{scene.title}</span>
                          <Badge variant={scene.status === "polished" ? "success" : scene.status === "draft" ? "warning" : "muted"}>
                            {scene.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted mt-1 leading-relaxed">{scene.summary}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {scene.pov}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {scene.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Palette className="w-3 h-3" />
                            {scene.mood}
                          </span>
                          <span className="flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            {scene.wordCount} words
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
