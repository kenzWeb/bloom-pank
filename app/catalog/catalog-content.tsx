"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { ProductCard, QuickView } from "@/components/sections";
import { Product, CategoryType } from "@/types";

export const CatalogContent = () => {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") as CategoryType | null;
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products;

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-black/60">Товары не найдены</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>

      <QuickView
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
};
