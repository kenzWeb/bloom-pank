"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <motion.div
        whileHover={{ rotate: 180, scale: 1.1 }}
        transition={{ duration: 0.4, type: "spring" }}
        className="w-11 h-11 bg-acid border-2 border-black flex items-center justify-center shadow-[3px_3px_0_0_#1A1A1A]"
      >
        <span className="text-2xl">🌸</span>
      </motion.div>

      <div className="flex flex-col leading-none">
        <span className="text-2xl font-black tracking-tighter" style={{ fontFamily: "var(--font-display)" }}>
          BLOOM
        </span>
        <span
          className="text-sm font-bold tracking-[0.3em] text-pink -mt-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          PUNK
        </span>
      </div>
    </Link>
  );
};
