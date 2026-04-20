"use client";

import { forwardRef } from "react";
import { cn } from "@/app/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  as?: "button" | "a";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-300 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary:
        "bg-amber-500 text-stone-900 hover:bg-amber-400 shadow-lg shadow-amber-500/25 hover:shadow-amber-400/40 hover:-translate-y-0.5 active:translate-y-0",
      secondary:
        "bg-stone-900 text-white hover:bg-stone-800 shadow-lg hover:shadow-stone-900/30 hover:-translate-y-0.5 active:translate-y-0",
      outline:
        "border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white hover:-translate-y-0.5 active:translate-y-0",
      ghost:
        "text-stone-700 hover:text-stone-900 hover:bg-stone-100 active:bg-stone-200",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
