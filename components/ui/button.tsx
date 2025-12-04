"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-acid text-black hover:translate-x-[2px] hover:translate-y-[2px]",
  secondary: "bg-pink text-black hover:translate-x-[2px] hover:translate-y-[2px]",
  outline: "bg-cream border-2 border-black hover:bg-acid",
  ghost: "bg-transparent hover:bg-black/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const isNotGhost = variant !== "ghost";

    return (
      <button
        ref={ref}
        className={cn(
          "font-semibold transition-all duration-150 cursor-pointer",
          isNotGhost && "border-2 border-black shadow-[4px_4px_0_0_#1A1A1A]",
          isNotGhost && "hover:shadow-[2px_2px_0_0_#1A1A1A] active:shadow-none",
          "active:translate-x-[4px] active:translate-y-[4px]",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
