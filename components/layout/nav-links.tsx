"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavLinksProps {
  className?: string;
  onClick?: () => void;
  vertical?: boolean;
}

const links = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/delivery", label: "Доставка" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
];

export const NavLinks = ({ className, onClick, vertical }: NavLinksProps) => {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center gap-1", vertical && "flex-col items-start gap-2", className)}>
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link key={link.href} href={link.href} onClick={onClick} className="relative group">
            <span
              className={cn(
                "relative z-10 px-4 py-2 font-semibold text-sm uppercase tracking-wide transition-colors block",
                isActive ? "text-black" : "text-black/70 group-hover:text-black"
              )}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {link.label}
            </span>
            {isActive && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 bg-acid border-2 border-black -z-0"
                transition={{ type: "spring", duration: 0.5 }}
              />
            )}
            {!isActive && (
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-pink transition-all duration-300 group-hover:w-full group-hover:left-0" />
            )}
          </Link>
        );
      })}
    </nav>
  );
};
