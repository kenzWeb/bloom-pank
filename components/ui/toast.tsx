"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Check, AlertCircle, Info } from "lucide-react";
import { useToastStore, ToastType } from "@/store/toast";
import { cn } from "@/lib/utils";

const icons: Record<ToastType, typeof Check> = {
  success: Check,
  error: AlertCircle,
  info: Info,
};

const styles: Record<ToastType, string> = {
  success: "bg-mint",
  error: "bg-coral",
  info: "bg-lavender",
};

export const ToastContainer = () => {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = icons[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              className={cn(
                "flex items-center gap-3 px-4 py-3 min-w-[280px]",
                "border-2 border-black shadow-[4px_4px_0_0_#1A1A1A]",
                styles[toast.type]
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="flex-grow font-medium">{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} className="shrink-0 hover:opacity-70">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
