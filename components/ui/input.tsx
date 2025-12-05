import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full px-4 py-3 bg-cream",
          "border-2 border-black",
          "text-black placeholder:text-black/40",
          "shadow-[4px_4px_0_0_#1A1A1A]",
          "focus:outline-none focus:shadow-[2px_2px_0_0_#1A1A1A]",
          "focus:translate-x-[2px] focus:translate-y-[2px]",
          "transition-all duration-150",
          error && "border-coral bg-coral/10",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
