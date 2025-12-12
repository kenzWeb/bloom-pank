"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Star, ExternalLink } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { useToastStore } from "@/store/toast";
import { Modal } from "@/components/ui/modal";
import { Button, Badge } from "@/components/ui";
import { ProductImage } from "@/components/ui/product-image";
import { formatPrice } from "@/lib/format";

interface QuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickView = ({ product, isOpen, onClose }: QuickViewProps) => {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const addToast = useToastStore((state) => state.addToast);

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    addToast(`${product.name} добавлен в корзину`);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl w-full">
      <div className="grid md:grid-cols-2">
        <ProductImage src={product.image} alt={product.name} className="border-b-2 md:border-b-0 md:border-r-2 border-black" />

        <div className="p-6">
          <div className="flex gap-2 mb-3">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="acid" className="text-xs">{tag}</Badge>
            ))}
          </div>

          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>

          <div className="flex items-center gap-2 mb-4">
            <Star className="w-4 h-4 fill-acid stroke-black" />
            <span className="font-medium">{product.rating}</span>
          </div>

          <p className="text-black/70 mb-4">{product.description}</p>

          <div className="text-2xl font-bold mb-6">{formatPrice(product.price)}</div>

          <div className="flex gap-3">
            <Button onClick={handleAddToCart} disabled={!product.inStock} className="flex-grow">
              <ShoppingBag className="w-4 h-4 mr-2" />
              В корзину
            </Button>
            <Link href={`/product/${product.id}`} onClick={onClose}>
              <Button variant="outline">
                <ExternalLink className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
};
