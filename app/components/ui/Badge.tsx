import { cn } from "@/app/lib/utils";

interface BadgeProps {
  variant?: "available" | "occupied" | "neutral";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant = "neutral", children, className }: BadgeProps) {
  const variants = {
    available: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    occupied: "bg-rose-100 text-rose-700 border border-rose-200",
    neutral: "bg-stone-100 text-stone-600 border border-stone-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase",
        variants[variant],
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full flex-shrink-0",
          variant === "available" ? "bg-emerald-500 animate-pulse" : "",
          variant === "occupied" ? "bg-rose-400" : "",
          variant === "neutral" ? "bg-stone-400" : ""
        )}
      />
      {children}
    </span>
  );
}
