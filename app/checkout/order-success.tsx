"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Home, Package } from "lucide-react";
import { Card, Button } from "@/components/ui";

export const OrderSuccess = () => {
  const orderNumber = Math.floor(Math.random() * 900000) + 100000;

  return (
    <Card className="text-center py-12 max-w-lg mx-auto">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="w-20 h-20 bg-mint border-2 border-black mx-auto mb-6 flex items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]"
      >
        <CheckCircle className="w-10 h-10" />
      </motion.div>

      <h2 className="text-2xl font-bold mb-2">Заказ оформлен!</h2>
      <p className="text-black/70 mb-6">
        Номер заказа: <span className="font-bold">#{orderNumber}</span>
      </p>

      <div className="bg-lavender border-2 border-black p-4 mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Package className="w-5 h-5" />
          <span className="font-bold">Доставка сегодня</span>
        </div>
        <p className="text-sm text-black/70">
          Курьер свяжется с вами для уточнения времени
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/">
          <Button variant="outline">
            <Home className="w-4 h-4 mr-2" />
            На главную
          </Button>
        </Link>
        <Link href="/catalog">
          <Button>Продолжить покупки</Button>
        </Link>
      </div>
    </Card>
  );
};
