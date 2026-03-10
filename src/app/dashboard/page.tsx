"use client";

import Link from "next/link";
import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import ScoreRing from "@/components/ui/ScoreRing";
import { novels, formatNumber, getStatusColor } from "@/lib/demo-data";
import {
  BookOpen, Plus, Clock, TrendingUp, Sparkles, FileText,
  Zap, ArrowRight
} from "lucide-react";

const statusBadgeVariant = (s: string) => {
  switch (s) {
    case "generating": return "accent" as const;
    case "reviewing": return "warning" as const;
    case "published": return "success" as const;
    case "drafting": return "default" as const;
    default: return "muted" as const;
  }
};

export default function DashboardPage() {
  const activeNovels = novels.filter(n => n.status !== "archived");
  const totalWords = novels.reduce((acc, n) => acc + n.wordCount, 0);
  const avgScore = Math.round(novels.reduce((acc, n) => acc + n.qualityScore, 0) / novels.length);

  return (
    <AppShell>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Welcome back, Alex
          </h1>
          <p className="text-sm text-muted mt-1">Your creative studio is running 2 active pipelines</p>
        </div>
        <Link
          href="/new-novel"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white hover:opacity-90 transition-opacity shadow-lg shadow-accent/20"
        >
          <Plus className="w-4 h-4" />
          New Novel
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8 stagger-children">
        {[
          { icon: BookOpen, label: "Active Novels", value: activeNovels.length.toString(), sub: `${novels.length} total`, color: "text-accent" },
          { icon: FileText, label: "Total Words", value: formatNumber(totalWords), sub: "across all projects", color: "text-emerald-400" },
          { icon: TrendingUp, label: "Avg Quality", value: avgScore.toString(), sub: "publication ready", color: "text-amber-400" },
          { icon: Zap, label: "Active Pipelines", value: "2", sub: "generating now", color: "text-violet-400" },
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-5">
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-xs text-muted">{stat.sub}</span>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Novel Cards */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Your Novels</h2>
        <div className="flex gap-2">
          {["All", "Active", "Published", "Archived"].map(filter => (
            <button
              key={filter}
              className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                filter === "All" ? "bg-accent/10 text-accent" : "text-muted hover:text-foreground hover:bg-white/5"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
        {novels.map(novel => (
          <Link
            key={novel.id}
            href="/studio"
            className="glass-card p-5 hover:border-accent/20 transition-all duration-300 group cursor-pointer"
          >
            {/* Cover strip */}
            <div className={`h-2 rounded-full bg-gradient-to-r ${novel.coverColor} mb-4`} />

            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm truncate group-hover:text-accent transition-colors">
                  {novel.title}
                </h3>
                {novel.subtitle && (
                  <p className="text-xs text-muted truncate mt-0.5">{novel.subtitle}</p>
                )}
              </div>
              <ScoreRing score={novel.qualityScore} size={44} strokeWidth={4} />
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Badge variant={statusBadgeVariant(novel.status)}>
                {novel.status === "generating" && <Sparkles className="w-3 h-3" />}
                {novel.status}
              </Badge>
              <span className="text-xs text-muted">{novel.genre}</span>
            </div>

            <ProgressBar value={novel.progress} size="sm" />

            <div className="flex items-center justify-between mt-3 text-xs text-muted">
              <span>{formatNumber(novel.wordCount)} / {formatNumber(novel.targetWords)} words</span>
              <span>{novel.chapters} / {novel.targetChapters} ch</span>
            </div>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-subtle">
              <div className="flex items-center gap-1.5 text-xs text-muted">
                <Clock className="w-3 h-3" />
                {novel.updatedAt}
              </div>
              <span className="text-xs text-muted">{novel.pipelinePreset}</span>
            </div>
          </Link>
        ))}

        {/* New Novel Card */}
        <Link
          href="/new-novel"
          className="glass-card p-5 border-dashed border-border hover:border-accent/30 transition-all duration-300 flex flex-col items-center justify-center min-h-[220px] group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
            <Plus className="w-6 h-6 text-accent" />
          </div>
          <span className="text-sm font-medium text-muted group-hover:text-foreground transition-colors">
            Create New Novel
          </span>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <div className="glass-card divide-y divide-border-subtle">
          {[
            { action: "Prose generation completed", novel: "The Quantum Garden", time: "12 min ago", icon: Sparkles, color: "text-violet-400" },
            { action: "Quality review passed", novel: "Echoes of Ashenvale", time: "2 hours ago", icon: TrendingUp, color: "text-emerald-400" },
            { action: "Chapter 7 generated", novel: "Midnight Cipher", time: "4 hours ago", icon: FileText, color: "text-blue-400" },
            { action: "Cover generation started", novel: "Neon Requiem", time: "6 hours ago", icon: Zap, color: "text-amber-400" },
          ].map((activity, i) => {
            const Icon = activity.icon;
            return (
              <div key={i} className="flex items-center gap-4 px-5 py-4">
                <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${activity.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{activity.action}</p>
                  <p className="text-xs text-muted">{activity.novel}</p>
                </div>
                <span className="text-xs text-muted whitespace-nowrap">{activity.time}</span>
                <ArrowRight className="w-4 h-4 text-muted/30" />
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
