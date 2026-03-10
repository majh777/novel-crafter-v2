import clsx from "clsx";

export default function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "accent" | "muted";
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border",
        {
          default: "text-foreground bg-white/5 border-border",
          success: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
          warning: "text-amber-400 bg-amber-400/10 border-amber-400/20",
          danger: "text-red-400 bg-red-400/10 border-red-400/20",
          accent: "text-violet-400 bg-violet-400/10 border-violet-400/20",
          muted: "text-zinc-400 bg-zinc-400/10 border-zinc-400/20",
        }[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
