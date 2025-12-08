import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className }: SkeletonProps) => {
  return (
    <div
      className={cn(
        "bg-black/10 animate-pulse border-2 border-black/20",
        className
      )}
    />
  );
};
