"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import { Input } from "@/components/ui";
import { ProductImage } from "@/components/ui/product-image";
import { formatPrice } from "@/lib/format";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/60 flex items-start justify-center pt-20 px-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="bg-cream border-2 border-black shadow-[8px_8px_0_0_#1A1A1A] w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b-2 border-black p-4">
              <Search className="w-5 h-5 mr-3 text-black/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск цветов..."
                className="flex-grow bg-transparent outline-none text-lg"
                autoFocus
              />
              <button onClick={handleClose} className="p-1 hover:bg-black/5 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {results.length > 0 && (
              <div className="max-h-[400px] overflow-auto">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    onClick={handleClose}
                    className="flex items-center gap-4 p-4 hover:bg-acid/20 transition-colors border-b border-black/10"
                  >
                    <ProductImage src={product.image} alt={product.name} size="sm" className="border-2 border-black" />
                    <div className="flex-grow">
                      <h4 className="font-bold">{product.name}</h4>
                      <p className="text-sm text-black/60 line-clamp-1">{product.description}</p>
                    </div>
                    <span className="font-bold">{formatPrice(product.price)}</span>
                  </Link>
                ))}
              </div>
            )}

            {query.length >= 2 && results.length === 0 && (
              <div className="p-8 text-center text-black/60">Ничего не найдено</div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
