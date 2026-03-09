"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Botão reutilizável no estilo do Lab do Iuri.
 * Variantes: default (verde neon), outline, ghost, danger.
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22c55e]/50 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      default:
        "bg-[#22c55e] text-black hover:bg-[#16a34a] active:scale-[0.98]",
      outline:
        "border border-[#22c55e]/60 text-[#22c55e] hover:bg-[#22c55e]/10",
      ghost: "text-zinc-300 hover:bg-zinc-800 hover:text-white",
      danger:
        "bg-red-600/90 text-white hover:bg-red-600 border border-red-500/50",
    };

    const sizes = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
