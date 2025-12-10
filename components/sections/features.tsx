"use client";

import { motion } from "framer-motion";
import { Truck, Clock, Heart, Shield } from "lucide-react";
import { Container, Card } from "@/components/ui";

const features = [
  {
    icon: Truck,
    title: "Быстрая доставка",
    description: "Привезём за 2 часа в любую точку Москвы",
    color: "bg-mint",
  },
  {
    icon: Clock,
    title: "Работаем 24/7",
    description: "Принимаем заказы круглосуточно без выходных",
    color: "bg-peach",
  },
  {
    icon: Heart,
    title: "Свежие цветы",
    description: "Только свежие цветы с гарантией качества",
    color: "bg-pink",
  },
  {
    icon: Shield,
    title: "Гарантия",
    description: "Вернём деньги, если что-то пошло не так",
    color: "bg-lavender",
  },
];

export const Features = () => {
  return (
    <section className="py-12 md:py-16 bg-black">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold text-cream mb-8 text-center">
          Почему выбирают нас
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card hover={false} className="h-full text-center">
                <div
                  className={`w-14 h-14 ${feature.color} border-2 border-black mx-auto mb-4 flex items-center justify-center shadow-[3px_3px_0_0_#1A1A1A]`}
                >
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-black/60">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
