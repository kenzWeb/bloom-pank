"use client";

import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="w-16 h-16 bg-acid border-2 border-black flex items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]"
      >
        <Flower2 className="w-8 h-8" />
      </motion.div>
    </div>
  );
}
