import clsx from "clsx";

export default function ProgressBar({
  value,
  max = 100,
  size = "md",
  color = "accent",
  showLabel = false,
  className,
}: {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  color?: "accent" | "success" | "warning" | "danger" | "gold";
  showLabel?: boolean;
  className?: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  const heights = { sm: "h-1", md: "h-2", lg: "h-3" };
  const colors = {
    accent: "from-accent to-accent-3",
    success: "from-emerald-500 to-emerald-400",
    warning: "from-amber-500 to-yellow-400",
    danger: "from-red-500 to-red-400",
    gold: "from-amber-500 to-yellow-300",
  };

  return (
    <div className={clsx("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between text-xs text-muted mb-1.5">
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className={clsx("w-full rounded-full bg-white/5 overflow-hidden", heights[size])}>
        <div
          className={clsx("h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out animate-progress", colors[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
