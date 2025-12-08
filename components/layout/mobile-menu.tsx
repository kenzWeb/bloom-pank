"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { NavLinks } from "./nav-links";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const totalItems = useCartStore((state) => state.totalItems);
  const wishlistItems = useWishlistStore((state) => state.items);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden border-t-2 border-black bg-cream overflow-hidden"
        >
          <div className="p-6 space-y-6">
            <NavLinks vertical onClick={onClose} />

            <div className="grid grid-cols-2 gap-3 pt-4 border-t-2 border-black/10">
              <Link href="/wishlist" onClick={onClose}>
                <div className="flex items-center justify-center gap-2 p-3 bg-lavender border-2 border-black">
                  <Heart className="w-5 h-5" />
                  <span className="font-bold text-sm">Избранное</span>
                  {wishlistItems.length > 0 && (
                    <span className="w-5 h-5 bg-coral text-cream text-xs font-bold flex items-center justify-center rounded-full">
                      {wishlistItems.length}
                    </span>
                  )}
                </div>
              </Link>

              <Link href="/cart" onClick={onClose}>
                <div className="flex items-center justify-center gap-2 p-3 bg-acid border-2 border-black">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-bold text-sm">Корзина</span>
                  {totalItems() > 0 && (
                    <span className="w-5 h-5 bg-pink text-black text-xs font-bold flex items-center justify-center border border-black">
                      {totalItems()}
                    </span>
                  )}
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
