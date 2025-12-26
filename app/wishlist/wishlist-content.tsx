"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";
import { useToastStore } from "@/store/toast";
import { Card, Button } from "@/components/ui";
import { ProductImage } from "@/components/ui/product-image";
import { formatPrice } from "@/lib/format";

export const WishlistContent = () => {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);
  const addToast = useToastStore((state) => state.addToast);

  const handleAddToCart = (product: typeof items[0]) => {
    addToCart(product);
    addToast(`${product.name} добавлен в корзину`);
  };

  if (items.length === 0) {
    return (
      <Card className="text-center py-12">
        <Heart className="w-16 h-16 mx-auto mb-4 text-black/30" />
        <h2 className="text-xl font-bold mb-2">Список пуст</h2>
        <p className="text-black/60 mb-6">Добавьте понравившиеся букеты в избранное</p>
        <Link href="/catalog"><Button>Перейти в каталог</Button></Link>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((product) => (
        <Card key={product.id} className="group">
          <Link href={`/product/${product.id}`}>
            <ProductImage src={product.image} alt={product.name} className="border-2 border-black mb-4" />
          </Link>

          <Link href={`/product/${product.id}`}>
            <h3 className="font-bold text-lg mb-1 group-hover:text-pink transition-colors">{product.name}</h3>
          </Link>

          <p className="text-sm text-black/60 mb-3 line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between">
            <span className="text-xl font-bold">{formatPrice(product.price)}</span>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => handleAddToCart(product)} disabled={!product.inStock}>
                <ShoppingBag className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={() => removeItem(product.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
