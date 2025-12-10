"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Container, Card } from "@/components/ui";
import { categories } from "@/data/categories";

export const Categories = () => {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Категории</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link href={`/catalog?category=${category.id}`}>
                <Card className={`${category.color} text-center py-6`}>
                  <h3 className="font-bold text-lg">{category.name}</h3>
                  <p className="text-sm text-black/60 mt-1">
                    {category.description}
                  </p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
