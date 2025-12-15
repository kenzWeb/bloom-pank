"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Card, Button } from "@/components/ui";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

export const CatalogFilters = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");

  const handleCategoryClick = (categoryId: string | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (categoryId) {
      params.set("category", categoryId);
    } else {
      params.delete("category");
    }

    router.push(`/catalog?${params.toString()}`);
  };

  return (
    <aside>
      <Card hover={false}>
        <h3 className="font-bold mb-4">Категории</h3>

        <div className="flex flex-col gap-2">
          <Button
            variant={!activeCategory ? "primary" : "ghost"}
            size="sm"
            className="justify-start"
            onClick={() => handleCategoryClick(null)}
          >
            Все товары
          </Button>

          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "primary" : "ghost"}
              size="sm"
              className={cn("justify-start")}
              onClick={() => handleCategoryClick(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </Card>
    </aside>
  );
};
