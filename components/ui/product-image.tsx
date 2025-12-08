"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizes = {
  sm: "w-20 h-20",
  md: "aspect-square",
  lg: "aspect-square",
};

export const ProductImage = ({ src, alt, className, size = "md" }: ProductImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={cn("bg-lavender flex items-center justify-center text-4xl", sizes[size], className)}>
        🌷
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-lavender", sizes[size], className)}>
      {isLoading && (
        <div className="absolute inset-0 bg-black/10 animate-pulse" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        className={cn("object-cover transition-opacity duration-300", isLoading ? "opacity-0" : "opacity-100")}
        onLoad={() => setIsLoading(false)}
        onError={() => setError(true)}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      />
    </div>
  );
};
