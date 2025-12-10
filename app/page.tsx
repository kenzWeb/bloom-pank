import { Hero, ProductGrid, Categories, Features, Stats, CTA } from "@/components/sections";
import { products } from "@/data/products";

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <Hero />
      <Stats />
      <Categories />
      <ProductGrid products={featuredProducts} title="Хиты продаж" />
      <Features />
      <CTA />
    </>
  );
}
