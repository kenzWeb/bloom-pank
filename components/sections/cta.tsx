"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { Container, Button } from "@/components/ui";

export const CTA = () => {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-acid border-2 border-black shadow-[8px_8px_0_0_#1A1A1A] p-8 md:p-12 text-center"
        >
          <div className="w-16 h-16 bg-pink border-2 border-black mx-auto mb-6 flex items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]">
            <Gift className="w-8 h-8" />
          </div>

          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Первый заказ со скидкой 15%
          </h2>

          <p className="text-lg text-black/70 mb-8 max-w-md mx-auto">
            Используй промокод BLOOM15 при оформлении и получи скидку на первый заказ
          </p>

          <Link href="/catalog">
            <Button variant="secondary" size="lg">
              Выбрать букет
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
};
