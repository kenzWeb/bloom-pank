"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { Container, Button } from "@/components/ui";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  title?: string;
  showAll?: boolean;
}

export const ProductGrid = ({
  products,
  title = "Популярные букеты",
  showAll = true,
}: ProductGridProps) => {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          {showAll && (
            <Link href="/catalog">
              <Button variant="ghost" size="sm">
                Все товары
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};
