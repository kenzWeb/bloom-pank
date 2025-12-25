"use client";

import { motion } from "framer-motion";
import { Leaf, Palette, Zap, Heart } from "lucide-react";
import { Container, Card } from "@/components/ui";

const values = [
  {
    icon: Palette,
    title: "Креативность",
    description: "Каждый букет — уникальное произведение искусства",
    color: "bg-lavender",
  },
  {
    icon: Leaf,
    title: "Экологичность",
    description: "Используем переработанную упаковку и локальные цветы",
    color: "bg-mint",
  },
  {
    icon: Zap,
    title: "Скорость",
    description: "Доставка за 2 часа — это наш стандарт",
    color: "bg-acid",
  },
  {
    icon: Heart,
    title: "Любовь к делу",
    description: "Мы обожаем то, что делаем, и это видно",
    color: "bg-pink",
  },
];

export const ValuesSection = () => {
  return (
    <section className="py-12 md:py-16 bg-black">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold text-cream mb-8 text-center">
          Наши ценности
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover={false} className="h-full text-center">
                <div className={`w-14 h-14 ${value.color} border-2 border-black mx-auto mb-4 flex items-center justify-center`}>
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-black/60">{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
