"use client";

import AppShell from "@/components/layout/AppShell";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import { novels } from "@/lib/demo-data";
import {
  Download, FileText, BookOpen, Package, CheckCircle2,
  Clock, HardDrive, Globe, Printer
} from "lucide-react";
import clsx from "clsx";

const novel = novels[0];

const exportFormats = [
  {
    id: "epub",
    name: "EPUB 3",
    desc: "Standard e-book format for Kindle, Apple Books, and most readers",
    icon: BookOpen,
    size: "2.4 MB",
    status: "ready",
    features: ["Table of Contents", "Cover Image", "Metadata", "Chapter Navigation"],
  },
  {
    id: "docx",
    name: "DOCX",
    desc: "Microsoft Word format for editors and traditional publishing",
    icon: FileText,
    size: "1.8 MB",
    status: "ready",
    features: ["Styled Headings", "Page Breaks", "Track Changes Ready", "Print Layout"],
  },
  {
    id: "pdf",
    name: "PDF (Print-Ready)",
    desc: "High-quality PDF with proper margins for print-on-demand",
    icon: Printer,
    size: "4.1 MB",
    status: "generating",
    features: ["Trim Marks", "Bleed Areas", "Embedded Fonts", "CMYK Colors"],
  },
  {
    id: "html",
    name: "HTML Bundle",
    desc: "Web-ready format for online publishing and serialization",
    icon: Globe,
    size: "890 KB",
    status: "ready",
    features: ["Responsive Layout", "Dark Mode", "SEO Meta", "Open Graph"],
  },
  {
    id: "source",
    name: "Source Bundle",
    desc: "Complete project archive with all assets, prompts, and metadata",
    icon: Package,
    size: "12.3 MB",
    status: "ready",
    features: ["All Prompts", "Model Configs", "Draft History", "Quality Reports"],
  },
];

const exportHistory = [
  { format: "EPUB 3", date: "Mar 9, 2026", size: "2.1 MB", novel: "Echoes of Ashenvale" },
  { format: "DOCX", date: "Mar 8, 2026", size: "1.5 MB", novel: "Echoes of Ashenvale" },
  { format: "Source Bundle", date: "Mar 5, 2026", size: "15.2 MB", novel: "The Last Cartographer" },
  { format: "PDF", date: "Feb 28, 2026", size: "3.8 MB", novel: "The Last Cartographer" },
  { format: "EPUB 3", date: "Feb 28, 2026", size: "2.3 MB", novel: "The Last Cartographer" },
];

export default function ExportsPage() {
  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            Export Center
          </h1>
          <p className="text-sm text-muted mt-1">{novel.title} — Package and distribute your manuscript</p>
        </div>
        <button className="px-4 py-2.5 text-xs rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white font-medium flex items-center gap-1.5 hover:opacity-90 transition-opacity">
          <Download className="w-3 h-3" />
          Export All Formats
        </button>
      </div>

      {/* Format Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 stagger-children">
        {exportFormats.map(fmt => {
          const Icon = fmt.icon;
          return (
            <div key={fmt.id} className="glass-card p-5 hover:border-accent/20 transition-all duration-300 group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <Badge variant={fmt.status === "ready" ? "success" : fmt.status === "generating" ? "accent" : "muted"}>
                  {fmt.status === "ready" && <CheckCircle2 className="w-3 h-3" />}
                  {fmt.status === "generating" && <Clock className="w-3 h-3" />}
                  {fmt.status}
                </Badge>
              </div>

              <h3 className="text-sm font-semibold mb-1">{fmt.name}</h3>
              <p className="text-xs text-muted mb-4 leading-relaxed">{fmt.desc}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {fmt.features.map(f => (
                  <span key={f} className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-muted border border-border-subtle">
                    {f}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <HardDrive className="w-3 h-3" />
                  {fmt.size}
                </div>
                {fmt.status === "ready" ? (
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-xs font-medium hover:bg-accent/20 transition-colors">
                    <Download className="w-3 h-3" />
                    Download
                  </button>
                ) : (
                  <div className="w-20">
                    <ProgressBar value={65} size="sm" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Metadata Preview */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Book Metadata</h3>
          <div className="space-y-3 text-xs">
            {[
              { label: "Title", value: novel.title },
              { label: "Subtitle", value: novel.subtitle || "—" },
              { label: "Author", value: "Alex Mbiam" },
              { label: "Genre", value: novel.genre },
              { label: "Word Count", value: novel.wordCount.toLocaleString() },
              { label: "Chapters", value: novel.chapters.toString() },
              { label: "Language", value: "English" },
              { label: "ISBN", value: "978-1-234567-89-0" },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-1 border-b border-border-subtle last:border-0">
                <span className="text-muted">{item.label}</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold mb-4">Distribution Targets</h3>
          <div className="space-y-2">
            {[
              { name: "Amazon KDP", status: "Compatible", ready: true },
              { name: "Apple Books", status: "Compatible", ready: true },
              { name: "Google Play Books", status: "Compatible", ready: true },
              { name: "IngramSpark", status: "PDF Required", ready: false },
              { name: "Smashwords", status: "Compatible", ready: true },
              { name: "Draft2Digital", status: "Compatible", ready: true },
            ].map(target => (
              <div key={target.name} className="flex items-center justify-between p-2.5 rounded-lg bg-white/5">
                <span className="text-xs font-medium">{target.name}</span>
                <Badge variant={target.ready ? "success" : "warning"}>{target.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Export History */}
      <div className="glass-card">
        <div className="px-5 py-3 border-b border-border-subtle">
          <h3 className="text-sm font-semibold">Export History</h3>
        </div>
        {exportHistory.map((exp, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-3 border-b border-border-subtle last:border-0">
            <FileText className="w-4 h-4 text-muted shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-xs font-medium">{exp.format}</span>
              <span className="text-xs text-muted ml-2">— {exp.novel}</span>
            </div>
            <span className="text-xs text-muted">{exp.size}</span>
            <span className="text-xs text-muted">{exp.date}</span>
            <button className="text-accent hover:text-accent/80 transition-colors">
              <Download className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
