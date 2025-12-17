import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { Container } from "@/components/ui";
import { ProductDetails } from "./product-details";
import { ProductGrid } from "@/components/sections";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return { title: "Товар не найден" };

  return {
    title: `${product.name} — BloomPunk`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) notFound();

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="py-12">
        <Container>
          <ProductDetails product={product} />
        </Container>
      </section>

      {relatedProducts.length > 0 && (
        <ProductGrid products={relatedProducts} title="Похожие товары" showAll={false} />
      )}
    </>
  );
}
