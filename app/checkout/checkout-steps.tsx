"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { Card } from "@/components/ui";
import { PaymentMethods } from "./payment-methods";
import { OrderSummary } from "./order-summary";
import { OrderSuccess } from "./order-success";

type Step = "payment" | "success";

export const CheckoutSteps = () => {
  const [step, setStep] = useState<Step>("payment");
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const { totalItems, clearCart } = useCartStore();

  if (totalItems() === 0 && step !== "success") {
    return (
      <Card className="text-center py-12">
        <p className="text-xl">Корзина пуста</p>
      </Card>
    );
  }

  const handlePayment = () => {
    clearCart();
    setStep("success");
  };

  return (
    <AnimatePresence mode="wait">
      {step === "payment" && (
        <motion.div
          key="payment"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className="grid md:grid-cols-[1fr_320px] gap-8"
        >
          <PaymentMethods selected={paymentMethod} onSelect={setPaymentMethod} />
          <OrderSummary
            paymentMethod={paymentMethod}
            onPay={handlePayment}
          />
        </motion.div>
      )}

      {step === "success" && (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <OrderSuccess />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
