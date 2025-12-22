"use client";

import { useCartStore } from "@/store/cart";
import { Card, Button } from "@/components/ui";
import { formatPrice } from "@/lib/format";

interface OrderSummaryProps {
  paymentMethod: string | null;
  onPay: () => void;
}

export const OrderSummary = ({ paymentMethod, onPay }: OrderSummaryProps) => {
  const { items, totalPrice } = useCartStore();
  const delivery = 0;
  const total = totalPrice() + delivery;

  return (
    <Card hover={false} className="h-fit sticky top-24">
      <h2 className="text-xl font-bold mb-4">Ваш заказ</h2>

      <div className="space-y-3 mb-6">
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="flex justify-between text-sm">
            <span className="truncate mr-2">{product.name} × {quantity}</span>
            <span className="font-medium shrink-0">{formatPrice(product.price * quantity)}</span>
          </div>
        ))}
      </div>

      <div className="border-t-2 border-black pt-4 space-y-2">
        <div className="flex justify-between">
          <span>Товары</span>
          <span>{formatPrice(totalPrice())}</span>
        </div>
        <div className="flex justify-between">
          <span>Доставка</span>
          <span className="text-mint font-bold">Бесплатно</span>
        </div>
        <div className="flex justify-between text-xl font-bold pt-2">
          <span>Итого</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <Button
        className="w-full mt-6"
        size="lg"
        disabled={!paymentMethod}
        onClick={onPay}
      >
        {paymentMethod ? "Оплатить" : "Выберите способ оплаты"}
      </Button>
    </Card>
  );
};
