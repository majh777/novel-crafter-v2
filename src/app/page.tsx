import Link from "next/link";
import { BookOpen, Sparkles, Layers, BarChart3, Wand2, Shield, ArrowRight, Zap, Globe, Star } from "lucide-react";

const features = [
  { icon: Wand2, title: "AI Novel Wizard", desc: "Concept to manuscript in hours. Choose your genre, voice, and model pipeline." },
  { icon: Sparkles, title: "Generation Studio", desc: "Watch your novel come to life with real-time pipeline progress and stage metrics." },
  { icon: Layers, title: "Scene Architect", desc: "Blueprint every chapter and scene with AI-powered narrative structure." },
  { icon: Shield, title: "Quality Scoring", desc: "Multi-dimensional readiness scores ensure publication-grade output." },
  { icon: BarChart3, title: "Portfolio Analytics", desc: "Track your creative output, costs, and publishing performance." },
  { icon: Globe, title: "Multi-Model Routing", desc: "Route planning to Claude, prose to DeepSeek, review to GPT — your rules." },
];

const stats = [
  { value: "435K+", label: "Words Generated" },
  { value: "6", label: "Novels Crafted" },
  { value: "94", label: "Top Quality Score" },
  { value: "5", label: "AI Models Available" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-3/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-2/3 rounded-full blur-[150px]" />
      </div>

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-3 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-semibold tracking-tight">NovelCrafter</span>
            <span className="text-[10px] text-muted uppercase tracking-widest ml-2">Studio</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-sm text-muted hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 text-sm font-medium rounded-xl bg-gradient-to-r from-accent to-accent-3 text-white hover:opacity-90 transition-opacity shadow-lg shadow-accent/20"
          >
            Open Studio
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-24 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium mb-8 animate-fade-in">
          <Zap className="w-3 h-3" />
          Powered by Multi-Model AI Pipelines
        </div>

        <h1 className="text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in" style={{ fontFamily: "var(--font-playfair)" }}>
          Craft Novels with
          <br />
          <span className="gradient-text">Cinematic AI</span>
        </h1>

        <p className="text-lg text-muted max-w-2xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          From concept to published manuscript in hours, not months. NovelCrafter Studio orchestrates
          Claude, DeepSeek, and GPT models through intelligent pipelines to produce
          publication-ready novels.
        </p>

        <div className="flex items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <Link
            href="/new-novel"
            className="group inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold rounded-2xl bg-gradient-to-r from-accent to-accent-3 text-white hover:opacity-90 transition-all shadow-xl shadow-accent/25 hover:shadow-accent/40"
          >
            Start Crafting
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium rounded-2xl border border-border hover:border-accent/30 hover:bg-accent/5 transition-all"
          >
            View Dashboard
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-20 stagger-children">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card px-6 py-5">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
            Everything You Need to <span className="gradient-text">Publish</span>
          </h2>
          <p className="text-muted text-sm max-w-lg mx-auto">
            A complete AI-powered publishing workflow, from initial concept to final export.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="glass-card p-6 hover:border-accent/20 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-sm font-semibold mb-2">{f.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pipeline visualization */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 pb-32">
        <div className="glass-card p-8">
          <h3 className="text-lg font-semibold mb-6 text-center" style={{ fontFamily: "var(--font-playfair)" }}>
            Intelligent Pipeline Architecture
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["Concept", "Outline", "World", "Characters", "Chapters", "Prose", "Editing", "Review", "Cover", "Export"].map((stage, i) => (
              <div key={stage} className="flex items-center gap-3">
                <div className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                  i < 6 ? "bg-accent/10 border-accent/20 text-accent" :
                  i === 6 ? "bg-amber-400/10 border-amber-400/20 text-amber-400 animate-pulse" :
                  "bg-white/5 border-border text-muted"
                }`}>
                  {stage}
                </div>
                {i < 9 && <span className="text-muted/30 text-xs">&gt;</span>}
              </div>
            ))}
          </div>
          <div className="mt-6 h-2 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full w-[65%] rounded-full bg-gradient-to-r from-accent to-accent-3 animate-progress" />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted">
            <span>6 of 10 stages completed</span>
            <span>~3h remaining</span>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="relative z-10 max-w-3xl mx-auto px-8 pb-32 text-center">
        <div className="glass-card p-10">
          <div className="flex justify-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
          </div>
          <blockquote className="text-lg font-medium leading-relaxed mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
            &ldquo;NovelCrafter turned my vague sci-fi concept into a polished 80,000-word manuscript in
            under a week. The multi-model routing is a game-changer — Claude plans the structure,
            DeepSeek writes beautiful prose, and GPT catches every inconsistency.&rdquo;
          </blockquote>
          <div className="text-sm text-muted">
            <span className="text-foreground font-medium">Alex M.</span> — Published 4 novels with NovelCrafter
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pb-20 text-center">
        <Link
          href="/new-novel"
          className="group inline-flex items-center gap-2 px-10 py-4 text-sm font-semibold rounded-2xl bg-gradient-to-r from-accent to-accent-3 text-white hover:opacity-90 transition-all shadow-xl shadow-accent/25"
        >
          Start Your First Novel
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <p className="text-xs text-muted mt-4">No credit card required. Free tier includes 1 novel per month.</p>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border-subtle py-8 text-center text-xs text-muted">
        <p>&copy; 2026 NovelCrafter Studio. Built with love and AI.</p>
      </footer>
    </div>
  );
}
