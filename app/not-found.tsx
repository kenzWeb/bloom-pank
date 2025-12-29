"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Search, Flower2 } from "lucide-react";
import { Container, Button, Card } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-20">
      <Container size="sm">
        <Card className="text-center py-12">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: [10, -10, 10] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-24 h-24 bg-pink border-2 border-black mx-auto mb-6 flex items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]"
          >
            <Flower2 className="w-12 h-12" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold mb-4"
          >
            404
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-black/70 mb-8"
          >
            Упс! Этот цветок ещё не вырос
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/">
              <Button size="lg">
                <Home className="w-5 h-5 mr-2" />
                На главную
              </Button>
            </Link>
            <Link href="/catalog">
              <Button variant="outline" size="lg">
                <Search className="w-5 h-5 mr-2" />
                В каталог
              </Button>
            </Link>
          </motion.div>
        </Card>
      </Container>
    </section>
  );
}
