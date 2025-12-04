import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "acid" | "pink" | "mint" | "peach" | "lavender";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-black text-cream",
  acid: "bg-acid text-black",
  pink: "bg-pink text-black",
  mint: "bg-mint text-black",
  peach: "bg-peach text-black",
  lavender: "bg-lavender text-black",
};

export const Badge = ({
  className,
  variant = "default",
  ...props
}: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5",
        "text-xs font-semibold uppercase tracking-wide",
        "border-2 border-black",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
