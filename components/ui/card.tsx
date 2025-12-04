"use client";

import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export const Card = ({ className, hover = true, ...props }: CardProps) => {
  return (
    <div
      className={cn(
        "bg-cream border-2 border-black p-4",
        "shadow-[4px_4px_0_0_#1A1A1A]",
        hover && "transition-all duration-150",
        hover && "hover:shadow-[6px_6px_0_0_#1A1A1A]",
        hover && "hover:translate-x-[-2px] hover:translate-y-[-2px]",
        className
      )}
      {...props}
    />
  );
};

export const CardHeader = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("mb-3", className)} {...props} />;
};

export const CardTitle = ({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3 className={cn("text-xl font-bold tracking-tight", className)} {...props} />
  );
};

export const CardDescription = ({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => {
  return <p className={cn("text-sm text-black/70", className)} {...props} />;
};

export const CardContent = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn("", className)} {...props} />;
};

export const CardFooter = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={cn("mt-4 flex items-center gap-2", className)} {...props} />
  );
};
