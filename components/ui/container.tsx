import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "full";
}

const sizes = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  full: "max-w-full",
};

export const Container = ({
  className,
  size = "lg",
  ...props
}: ContainerProps) => {
  return (
    <div
      className={cn("mx-auto w-full px-4 md:px-6", sizes[size], className)}
      {...props}
    />
  );
};
