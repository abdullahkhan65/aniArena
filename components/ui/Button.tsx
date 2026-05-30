"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger" | "outline" | "accent";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
          {
            "bg-[#7c3aed] hover:bg-[#6d28d9] text-white shadow-lg hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]": variant === "primary",
            "bg-transparent hover:bg-white/5 text-[#94a3b8] hover:text-white border border-white/10": variant === "ghost",
            "bg-[#ef4444] hover:bg-[#dc2626] text-white": variant === "danger",
            "border border-[#7c3aed] text-[#7c3aed] hover:bg-[#7c3aed]/10": variant === "outline",
            "bg-[#f97316] hover:bg-[#ea6c0a] text-white shadow-lg hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]": variant === "accent",
          },
          {
            "text-sm px-3 py-1.5": size === "sm",
            "text-sm px-4 py-2": size === "md",
            "text-base px-6 py-3": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
export default Button;
