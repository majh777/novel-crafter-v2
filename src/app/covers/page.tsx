"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import { coverOptions } from "@/lib/demo-data";
import { Image as ImageIcon, Star, Check, RefreshCw, Wand2, Download } from "lucide-react";
import clsx from "clsx";

export default function CoversPage() {
  const [covers, setCovers] = useState(coverOptions);
  const [selectedId, setSelectedId] = useState(covers.find(c => c.selected)?.id || covers[0].id);

  const selectCover = (id: string) => {
    setSelectedId(id);
    setCovers(prev => prev.map(c => ({ ...c, selected: c.id === id })));
  };

  const selected = covers.find(c => c.id === selectedId)!;

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Cover Lab
          </h1>
          <p className="text-sm text-muted mt-1">The Quantum Garden — {covers.length} cover variations</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-xs rounded-xl border border-border text-muted hover:text-foreground transition-colors flex items-center gap-1.5">
            <RefreshCw className="w-3 h-3" />
            Regenerate All
          </button>
          <button className="px-4 py-2.5 text-xs rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity">
            <Wand2 className="w-3 h-3" />
            Generate New
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Gallery */}
        <div className="col-span-2">
          <div className="grid grid-cols-3 gap-4 stagger-children">
            {covers.map(cover => (
              <button
                key={cover.id}
                onClick={() => selectCover(cover.id)}
                className={clsx(
                  "glass-card overflow-hidden transition-all duration-300 group relative",
                  cover.id === selectedId ? "ring-2 ring-accent ring-offset-2 ring-offset-background" : "hover:border-accent/20"
                )}
              >
                {/* Cover art placeholder */}
                <div className={clsx("aspect-[2/3] bg-gradient-to-br flex flex-col items-center justify-center p-6 relative", cover.gradient)}>
                  <div className="text-center">
                    <div className="text-lg font-bold mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                      The Quantum
                    </div>
                    <div className="text-2xl font-bold gradient-text" style={{ fontFamily: "var(--font-playfair)" }}>
                      Garden
                    </div>
                    <div className="text-xs text-white/50 mt-3">A Novel by Alex Mbiam</div>
                  </div>

                  {/* Selected indicator */}
                  {cover.id === selectedId && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-medium text-white">Select</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="muted">{cover.style}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-medium">{cover.rating}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div className="space-y-4">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-4">Selected Cover</h3>
            <div className={clsx("aspect-[2/3] rounded-xl bg-gradient-to-br flex flex-col items-center justify-center p-6 mb-4", selected.gradient)}>
              <div className="text-center">
                <div className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                  The Quantum
                </div>
                <div className="text-3xl font-bold gradient-text" style={{ fontFamily: "var(--font-playfair)" }}>
                  Garden
                </div>
                <div className="text-xs text-white/50 mt-3">A Novel by Alex Mbiam</div>
              </div>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-muted">Style:</span>
                <span className="ml-2 font-medium">{selected.style}</span>
              </div>
              <div>
                <span className="text-muted">Prompt:</span>
                <p className="mt-1 text-muted leading-relaxed">{selected.prompt}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted">Rating:</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={clsx(
                        "w-3 h-3",
                        i < Math.floor(selected.rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-zinc-600"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-5 space-y-3">
            <h3 className="text-sm font-semibold">Actions</h3>
            <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent/10 text-accent text-xs font-medium border border-accent/20 hover:bg-accent/20 transition-colors">
              <Download className="w-3 h-3" />
              Download High-Res
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-muted text-xs border border-border hover:text-foreground transition-colors">
              <RefreshCw className="w-3 h-3" />
              Regenerate Variant
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-muted text-xs border border-border hover:text-foreground transition-colors">
              <ImageIcon className="w-3 h-3" />
              Edit Prompt
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
