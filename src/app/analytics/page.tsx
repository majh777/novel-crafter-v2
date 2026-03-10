"use client";

import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import { novels, analyticsData, formatNumber } from "@/lib/demo-data";
import {
  BarChart3, TrendingUp, BookOpen, DollarSign, Cpu, FileText,
  ArrowUpRight, ArrowDownRight, Sparkles
} from "lucide-react";
import clsx from "clsx";

export default function AnalyticsPage() {
  const totalWords = analyticsData.reduce((a, d) => a + d.wordsGenerated, 0);
  const totalCost = analyticsData.reduce((a, d) => a + d.cost, 0);
  const totalTokens = analyticsData.reduce((a, d) => a + d.tokensUsed, 0);
  const totalNovels = analyticsData.reduce((a, d) => a + d.novelsCompleted, 0);

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Analytics & Portfolio
          </h1>
          <p className="text-sm text-muted mt-1">Creative output and platform usage overview</p>
        </div>
        <div className="flex gap-2">
          {["6M", "1Y", "All"].map(range => (
            <button
              key={range}
              className={clsx(
                "px-3 py-1.5 text-xs rounded-lg transition-colors",
                range === "6M" ? "bg-accent/10 text-accent" : "text-muted hover:text-foreground hover:bg-white/5"
              )}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8 stagger-children">
        {[
          { icon: FileText, label: "Total Words", value: formatNumber(totalWords), change: "+23%", up: true, color: "text-emerald-400" },
          { icon: BookOpen, label: "Novels Completed", value: totalNovels.toString(), change: "+2", up: true, color: "text-violet-400" },
          { icon: Cpu, label: "Tokens Used", value: formatNumber(totalTokens), change: "+18%", up: true, color: "text-blue-400" },
          { icon: DollarSign, label: "Total Cost", value: `$${totalCost.toFixed(0)}`, change: "-8%", up: false, color: "text-amber-400" },
        ].map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-5">
              <div className="flex items-center justify-between mb-3">
                <Icon className={clsx("w-5 h-5", stat.color)} />
                <div className={clsx(
                  "flex items-center gap-0.5 text-xs font-medium",
                  stat.up ? "text-emerald-400" : "text-emerald-400"
                )}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Chart area */}
        <div className="col-span-2 space-y-6">
          {/* Bar Chart */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold mb-6">Words Generated Over Time</h3>
            <div className="flex items-end gap-3 h-48">
              {analyticsData.map((d, i) => {
                const maxWords = Math.max(...analyticsData.map(a => a.wordsGenerated));
                const height = (d.wordsGenerated / maxWords) * 100;
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-muted">{formatNumber(d.wordsGenerated)}</span>
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-accent/40 to-accent transition-all duration-700 animate-progress"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-muted">{d.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cost breakdown */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold mb-4">Monthly Cost Breakdown</h3>
            <div className="space-y-3">
              {analyticsData.map(d => (
                <div key={d.month} className="flex items-center gap-4">
                  <span className="text-xs text-muted w-8">{d.month}</span>
                  <div className="flex-1 h-6 bg-white/5 rounded-lg overflow-hidden flex">
                    <div
                      className="h-full bg-violet-500/50 transition-all duration-700"
                      style={{ width: `${(d.cost / 120) * 60}%` }}
                      title="Model costs"
                    />
                    <div
                      className="h-full bg-blue-500/50 transition-all duration-700"
                      style={{ width: `${(d.cost / 120) * 25}%` }}
                      title="Infrastructure"
                    />
                    <div
                      className="h-full bg-emerald-500/50 transition-all duration-700"
                      style={{ width: `${(d.cost / 120) * 15}%` }}
                      title="Storage"
                    />
                  </div>
                  <span className="text-xs font-medium w-16 text-right">${d.cost.toFixed(0)}</span>
                </div>
              ))}
              <div className="flex items-center gap-4 mt-2 pt-3 border-t border-border-subtle text-xs text-muted">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-violet-500/50" /> Models</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-blue-500/50" /> Infrastructure</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-emerald-500/50" /> Storage</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Portfolio */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Portfolio</h3>
            <div className="space-y-3">
              {novels.map(novel => (
                <div key={novel.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className={clsx("w-8 h-10 rounded bg-gradient-to-br flex items-center justify-center shrink-0", novel.coverColor)}>
                    <BookOpen className="w-3 h-3 text-white/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">{novel.title}</div>
                    <div className="text-[10px] text-muted">{novel.genre} · {formatNumber(novel.wordCount)} words</div>
                  </div>
                  <Badge variant={
                    novel.status === "published" ? "success" :
                    novel.status === "generating" ? "accent" :
                    novel.status === "reviewing" ? "warning" : "muted"
                  }>
                    {novel.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Model Usage */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Model Usage Distribution</h3>
            <div className="space-y-3">
              {[
                { model: "Claude Opus", pct: 35, color: "from-violet-500 to-violet-400" },
                { model: "DeepSeek R1", pct: 30, color: "from-blue-500 to-blue-400" },
                { model: "Claude Sonnet", pct: 20, color: "from-purple-500 to-purple-400" },
                { model: "GPT-4o", pct: 12, color: "from-emerald-500 to-emerald-400" },
                { model: "Gemini Pro", pct: 3, color: "from-amber-500 to-amber-400" },
              ].map(m => (
                <div key={m.model}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted">{m.model}</span>
                    <span>{m.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={clsx("h-full rounded-full bg-gradient-to-r animate-progress", m.color)}
                      style={{ width: `${m.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="glass-card p-5">
            <h3 className="text-xs font-medium text-muted mb-3">Achievements</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { emoji: "📚", label: "5 Novels" },
                { emoji: "✨", label: "400K Words" },
                { emoji: "🏆", label: "Score 96" },
                { emoji: "⚡", label: "Fast Draft" },
                { emoji: "🎨", label: "Cover Pro" },
                { emoji: "📊", label: "Analyst" },
              ].map(a => (
                <div key={a.label} className="text-center p-2 rounded-lg bg-white/5 border border-border-subtle">
                  <div className="text-lg mb-0.5">{a.emoji}</div>
                  <div className="text-[9px] text-muted">{a.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
