"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Menu, X, Heart, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { Container } from "@/components/ui";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { MobileMenu } from "./mobile-menu";
import { SearchModal } from "./search-modal";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems);
  const wishlistItems = useWishlistStore((state) => state.items);

  return (
    <>
      <header className="sticky top-0 z-50 bg-cream border-b-2 border-black">
        <Container>
          <div className="flex items-center justify-between h-18 md:h-22">
            <Logo />

            <NavLinks className="hidden lg:flex" />

            <div className="flex items-center gap-1">
              <HeaderButton onClick={() => setIsSearchOpen(true)} tooltip="Поиск">
                <Search className="w-5 h-5" />
              </HeaderButton>

              <HeaderButton href="/wishlist" tooltip="Избранное" count={wishlistItems.length} countColor="bg-coral">
                <Heart className="w-5 h-5" />
              </HeaderButton>

              <Link href="/cart" className="relative group">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2.5 bg-acid border-2 border-black shadow-[3px_3px_0_0_#1A1A1A] hover:shadow-[5px_5px_0_0_#1A1A1A] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-bold text-sm hidden sm:block" style={{ fontFamily: "var(--font-display)" }}>
                    Корзина
                  </span>
                  {totalItems() > 0 && (
                    <span className="w-6 h-6 bg-pink text-black text-xs font-bold flex items-center justify-center border-2 border-black -mr-1">
                      {totalItems()}
                    </span>
                  )}
                </motion.div>
              </Link>

              <button
                className="lg:hidden p-3 border-2 border-black bg-cream hover:bg-lavender transition-colors ml-2 cursor-pointer"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </Container>

        <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

interface HeaderButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  tooltip: string;
  count?: number;
  countColor?: string;
}

const HeaderButton = ({ children, onClick, href, tooltip, count, countColor = "bg-pink" }: HeaderButtonProps) => {
  const content = (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="relative p-2.5 border-2 border-transparent hover:border-black hover:bg-lavender/50 transition-all cursor-pointer"
    >
      {children}
      {count !== undefined && count > 0 && (
        <span className={`absolute -top-1 -right-1 w-5 h-5 ${countColor} text-cream text-[10px] font-bold flex items-center justify-center rounded-full border border-black`}>
          {count}
        </span>
      )}
    </motion.div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return <button onClick={onClick}>{content}</button>;
};
