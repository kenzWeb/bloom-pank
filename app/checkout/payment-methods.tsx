"use client";

import { CreditCard, Smartphone, Banknote, Building2 } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";

interface PaymentMethodsProps {
  selected: string | null;
  onSelect: (method: string) => void;
}

const methods = [
  { id: "card", name: "Банковская карта", description: "Visa, Mastercard, МИР", icon: CreditCard, color: "bg-mint" },
  { id: "sbp", name: "СБП", description: "Система быстрых платежей", icon: Smartphone, color: "bg-lavender" },
  { id: "cash", name: "Наличными", description: "При получении курьеру", icon: Banknote, color: "bg-peach" },
  { id: "invoice", name: "Счёт для юрлиц", description: "Безналичный расчёт", icon: Building2, color: "bg-pink" },
];

export const PaymentMethods = ({ selected, onSelect }: PaymentMethodsProps) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Способ оплаты</h2>
      <div className="grid gap-4">
        {methods.map((method) => (
          <Card
            key={method.id}
            hover={false}
            onClick={() => onSelect(method.id)}
            className={cn(
              "flex items-center gap-4 cursor-pointer transition-all",
              selected === method.id && "ring-4 ring-acid"
            )}
          >
            <div className={cn("w-12 h-12 flex items-center justify-center border-2 border-black", method.color)}>
              <method.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold">{method.name}</h3>
              <p className="text-sm text-black/60">{method.description}</p>
            </div>
            <div className="ml-auto w-6 h-6 border-2 border-black rounded-full flex items-center justify-center">
              {selected === method.id && <div className="w-3 h-3 bg-acid rounded-full" />}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
