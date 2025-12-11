"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container, Button, Badge } from "@/components/ui";

export const Hero = () => {
  return (
    <section className="py-12 md:py-20 overflow-hidden">
      <Container>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="acid" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Доставка за 2 часа
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Цветы для{" "}
              <span className="bg-pink px-2">дерзких</span>
            </h1>

            <p className="text-lg md:text-xl text-black/70 mb-8 max-w-md">
              Авторские букеты в стиле нео-брутализм. Никакой скуки — только яркие эмоции.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/catalog">
                <Button size="lg">
                  Смотреть каталог
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  О нас
                </Button>
              </Link>
            </div>
          </motion.div>

          <HeroVisual />
        </div>
      </Container>
    </section>
  );
};

const HeroVisual = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="relative"
  >
    <div className="aspect-square bg-lavender border-2 border-black shadow-[8px_8px_0_0_#1A1A1A] flex items-center justify-center text-6xl">
      🌸
    </div>
    <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-acid border-2 border-black flex items-center justify-center text-3xl shadow-[4px_4px_0_0_#1A1A1A]">
      🌿
    </div>
    <div className="absolute -top-4 -right-4 w-20 h-20 bg-pink border-2 border-black flex items-center justify-center text-2xl shadow-[4px_4px_0_0_#1A1A1A]">
      ✨
    </div>
  </motion.div>
);
