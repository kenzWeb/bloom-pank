"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Star, Eye, Heart } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { useToastStore } from "@/store/toast";
import { Card, Badge, Button } from "@/components/ui";
import { ProductImage } from "@/components/ui/product-image";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
  onQuickView?: (product: Product) => void;
}

export const ProductCard = ({ product, index = 0, onQuickView }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const addToast = useToastStore((state) => state.addToast);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product);
    addToast(`${product.name} добавлен в корзину`);
  };

  const handleToggleWishlist = () => {
    toggleItem(product);
    addToast(inWishlist ? "Удалено из избранного" : "Добавлено в избранное", "info");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group h-full flex flex-col">
        <Link href={`/product/${product.id}`} className="relative block">
          <ProductImage src={product.image} alt={product.name} className="border-2 border-black mb-4" />
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => { e.preventDefault(); handleToggleWishlist(); }}
              className={cn("p-2 border-2 border-black", inWishlist ? "bg-coral" : "bg-cream")}
            >
              <Heart className={cn("w-4 h-4", inWishlist && "fill-cream stroke-cream")} />
            </button>
            {onQuickView && (
              <button onClick={(e) => { e.preventDefault(); onQuickView(product); }} className="p-2 bg-cream border-2 border-black">
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="default">Нет в наличии</Badge>
            </div>
          )}
        </Link>

        <div className="flex gap-2 mb-2">
          {product.tags.map((tag) => (<Badge key={tag} variant="acid" className="text-[10px]">{tag}</Badge>))}
        </div>

        <Link href={`/product/${product.id}`}>
          <h3 className="font-bold text-lg mb-1 group-hover:text-pink transition-colors">{product.name}</h3>
        </Link>

        <p className="text-sm text-black/60 mb-3 line-clamp-2 flex-grow">{product.description}</p>

        <div className="flex items-center gap-1 mb-3">
          <Star className="w-4 h-4 fill-acid stroke-black" />
          <span className="text-sm font-medium">{product.rating}</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold">{formatPrice(product.price)}</span>
          <Button size="sm" onClick={handleAddToCart} disabled={!product.inStock}>
            <ShoppingBag className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
