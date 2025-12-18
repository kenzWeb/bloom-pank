"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star, Minus, Plus } from "lucide-react";
import { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { useToastStore } from "@/store/toast";
import { Button, Badge } from "@/components/ui";
import { ProductImage } from "@/components/ui/product-image";
import { formatPrice } from "@/lib/format";

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  const addToast = useToastStore((state) => state.addToast);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    addToast(`${product.name} (${quantity} шт.) добавлен в корзину`);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <ProductImage
          src={product.image}
          alt={product.name}
          size="lg"
          className="border-2 border-black shadow-[8px_8px_0_0_#1A1A1A]"
        />
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex gap-2 mb-4">
          {product.tags.map((tag) => (
            <Badge key={tag} variant="acid">{tag}</Badge>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>

        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 fill-acid stroke-black" />
          <span className="font-medium">{product.rating}</span>
        </div>

        <p className="text-lg text-black/70 mb-6">{product.description}</p>
        <div className="text-3xl font-bold mb-6">{formatPrice(product.price)}</div>

        <QuantitySelector quantity={quantity} setQuantity={setQuantity} />

        <Button size="lg" className="w-full mt-6" onClick={handleAddToCart} disabled={!product.inStock}>
          <ShoppingBag className="w-5 h-5 mr-2" />
          {product.inStock ? "В корзину" : "Нет в наличии"}
        </Button>
      </motion.div>
    </div>
  );
};

const QuantitySelector = ({ quantity, setQuantity }: { quantity: number; setQuantity: (q: number) => void }) => (
  <div className="flex items-center gap-4">
    <span className="font-medium">Количество:</span>
    <div className="flex items-center border-2 border-black">
      <button className="p-2 hover:bg-black/5 cursor-pointer" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
        <Minus className="w-4 h-4" />
      </button>
      <span className="px-4 font-bold">{quantity}</span>
      <button className="p-2 hover:bg-black/5 cursor-pointer" onClick={() => setQuantity(quantity + 1)}>
        <Plus className="w-4 h-4" />
      </button>
    </div>
  </div>
);
