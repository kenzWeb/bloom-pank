import { Suspense } from "react";
import { Container } from "@/components/ui";
import { CatalogContent } from "./catalog-content";
import { CatalogFilters } from "./catalog-filters";

export const metadata = {
  title: "Каталог — BloomPunk",
  description: "Каталог авторских букетов и цветочных композиций",
};

export default function CatalogPage() {
  return (
    <section className="py-12">
      <Container>
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Каталог</h1>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          <Suspense fallback={<div>Загрузка...</div>}>
            <CatalogFilters />
          </Suspense>

          <Suspense fallback={<div>Загрузка...</div>}>
            <CatalogContent />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
