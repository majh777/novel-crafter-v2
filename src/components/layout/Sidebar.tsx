"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen, LayoutDashboard, PenTool, Wand2, Layers, Image,
  FileText, Shield, Download, BarChart3, Settings, Sparkles, LogOut
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/new-novel", label: "New Novel", icon: Wand2 },
  { href: "/studio", label: "Generation Studio", icon: Sparkles },
  { href: "/scenes", label: "Scene Architect", icon: Layers },
  { href: "/covers", label: "Cover Lab", icon: Image },
  { href: "/reader", label: "Manuscript", icon: FileText },
  { href: "/quality", label: "Quality Score", icon: Shield },
  { href: "/exports", label: "Export Center", icon: Download },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-card/50 backdrop-blur-xl border-r border-border-subtle flex flex-col z-40">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 px-6 py-5 border-b border-border-subtle">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-3 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight">NovelCrafter</h1>
          <p className="text-[10px] text-muted uppercase tracking-widest">Studio</p>
        </div>
      </Link>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                isActive
                  ? "bg-accent/10 text-accent shadow-sm shadow-accent/5"
                  : "text-muted hover:text-foreground hover:bg-white/[0.03]"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {item.href === "/studio" && (
                <span className="ml-auto w-2 h-2 rounded-full bg-accent animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-border-subtle">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-2 to-accent-3 flex items-center justify-center text-xs font-bold text-white">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Alex Mbiam</p>
            <p className="text-xs text-muted truncate">Pro Plan</p>
          </div>
          <button className="text-muted hover:text-foreground transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
