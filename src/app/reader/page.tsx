"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import { chapters } from "@/lib/demo-data";
import {
  BookOpen, ChevronLeft, ChevronRight, Type, Minus, Plus,
  MessageSquare, Highlighter, Bookmark
} from "lucide-react";
import clsx from "clsx";

const sampleProse = `Elena pressed her palm against the garden gate, feeling the familiar buzz of quantum energy beneath the iron lattice. The roses here bloomed in seven colors simultaneously—a phenomenon that Dr. Voss had called "chromatic superposition" in his last paper, though Elena preferred her grandmother's term: the Dreaming.

The gate swung open without sound, and she stepped onto the path of crushed quartz that wound between the flower beds. Each step sent tiny ripples through the ground, as if the earth itself remembered her footfall and echoed it across parallel timelines.

"You're late," said a voice from the greenhouse.

Marcus emerged from between the glass panels, his lab coat streaked with pollen that shifted hue as it caught the light. In his left hand, he held a device that looked like a cross between a compass and a music box—the Entanglement Meter, their most reliable tool for measuring the garden's quantum fluctuations.

"The readings are off the chart this morning," he continued, holding up the device. Its needle spun lazily in three directions at once, a physical impossibility that had long since ceased to surprise either of them. "Whatever your grandmother planted in the northwest quadrant, it's creating a resonance cascade."

Elena felt a chill that had nothing to do with the morning air. A resonance cascade. The last time they'd observed one, an entire bed of quantum lilies had collapsed into a single timeline, their petals turning an ordinary, heartbreaking white.

She quickened her pace toward the northwest corner, where the oldest plants grew—the ones her grandmother had tended for decades before Elena understood what the garden truly was. These were the anchor plants, their root systems extending not just through soil but through the fabric of reality itself, holding open the pathways between worlds.

The chrysanthemums were the first sign. They stood in perfect rows, their golden heads nodding in a breeze that blew from no discernible direction. But their shadows—their shadows pointed wrong. Instead of stretching westward with the morning sun, each shadow reached toward the center of the bed, converging on a point where the air seemed to thicken and shimmer.

"Elena," Marcus whispered, his voice carrying the particular reverence he reserved for genuine anomalies. "Are you seeing this?"

She was. At the convergence point, the air had begun to crystallize. Not ice—something else entirely. Geometric patterns formed and dissolved in rapid succession, each one more complex than the last, as if reality itself were trying to express an equation too beautiful for ordinary matter to contain.`;

export default function ReaderPage() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [fontSize, setFontSize] = useState(16);
  const chapter = chapters[currentChapter];

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
              Manuscript Reader
            </h1>
            <p className="text-sm text-muted mt-1">The Quantum Garden</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg bg-white/5 border border-border text-muted hover:text-foreground transition-colors">
              <Highlighter className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 border border-border text-muted hover:text-foreground transition-colors">
              <MessageSquare className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 border border-border text-muted hover:text-foreground transition-colors">
              <Bookmark className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1 ml-2 px-2 py-1 bg-white/5 rounded-lg border border-border">
              <button onClick={() => setFontSize(Math.max(12, fontSize - 1))} className="p-1 text-muted hover:text-foreground">
                <Minus className="w-3 h-3" />
              </button>
              <Type className="w-3 h-3 text-muted mx-1" />
              <button onClick={() => setFontSize(Math.min(24, fontSize + 1))} className="p-1 text-muted hover:text-foreground">
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Chapter Navigation */}
        <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
          {chapters.slice(0, 10).map((ch, i) => (
            <button
              key={ch.id}
              onClick={() => setCurrentChapter(i)}
              className={clsx(
                "shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all border",
                i === currentChapter
                  ? "bg-accent/10 border-accent/20 text-accent"
                  : "bg-white/5 border-transparent text-muted hover:text-foreground"
              )}
            >
              Ch {ch.number}
            </button>
          ))}
          <span className="text-xs text-muted shrink-0">+18 more</span>
        </div>

        {/* Chapter Content */}
        <div className="glass-card p-10 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Badge variant="success">{chapter.status}</Badge>
            <span className="text-xs text-muted">{chapter.wordCount.toLocaleString()} words</span>
          </div>

          <h2 className="text-3xl font-bold mb-2 tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Chapter {chapter.number}
          </h2>
          <h3 className="text-lg text-muted mb-8" style={{ fontFamily: "var(--font-playfair)" }}>
            {chapter.title}
          </h3>

          <div
            className="prose prose-invert max-w-none leading-relaxed text-foreground/85"
            style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
          >
            {sampleProse.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-6">
                {i === 0 && (
                  <span className="text-4xl font-bold float-left mr-3 mt-1 leading-none gradient-text" style={{ fontFamily: "var(--font-playfair)" }}>
                    {paragraph.charAt(0)}
                  </span>
                )}
                {i === 0 ? paragraph.slice(1) : paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Chapter Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentChapter(Math.max(0, currentChapter - 1))}
            disabled={currentChapter === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-sm text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="text-xs text-muted">
            Chapter {chapter.number} of {chapters.length}
          </span>
          <button
            onClick={() => setCurrentChapter(Math.min(chapters.length - 1, currentChapter + 1))}
            disabled={currentChapter === chapters.length - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border text-sm text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </AppShell>
  );
}
