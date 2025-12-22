"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCartStore } from "@/store/cart";
import { useToastStore } from "@/store/toast";
import { Card, Button, Input, Textarea } from "@/components/ui";
import { formatPrice } from "@/lib/format";
import { checkoutSchema, CheckoutFormValues } from "@/lib/validation";
import { FormField } from "./form-field";

export const CheckoutForm = () => {
  const router = useRouter();
  const { totalPrice, totalItems } = useCartStore();
  const addToast = useToastStore((state) => state.addToast);
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = (data: CheckoutFormValues) => {
    localStorage.setItem("checkout-data", JSON.stringify(data));
    addToast("Данные сохранены. Выберите способ оплаты");
    router.push("/checkout");
  };

  if (totalItems() === 0) return null;

  return (
    <Card hover={false} className="h-fit sticky top-24">
      <h2 className="text-xl font-bold mb-6">Данные доставки</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField label="Имя" error={errors.name?.message}>
          <Input {...register("name")} placeholder="Ваше имя" error={!!errors.name} />
        </FormField>

        <FormField label="Телефон" error={errors.phone?.message}>
          <Input {...register("phone")} placeholder="+7 (999) 123-45-67" error={!!errors.phone} />
        </FormField>

        <FormField label="Email" error={errors.email?.message}>
          <Input {...register("email")} type="email" placeholder="email@example.com" error={!!errors.email} />
        </FormField>

        <FormField label="Адрес доставки" error={errors.address?.message}>
          <Input {...register("address")} placeholder="Улица, дом, квартира" error={!!errors.address} />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField label="Дата" error={errors.date?.message}>
            <Input {...register("date")} type="date" error={!!errors.date} />
          </FormField>
          <FormField label="Время" error={errors.time?.message}>
            <Input {...register("time")} type="time" error={!!errors.time} />
          </FormField>
        </div>

        <FormField label="Комментарий">
          <Textarea {...register("comment")} placeholder="Пожелания к заказу" />
        </FormField>

        <div className="pt-4 border-t-2 border-black">
          <div className="flex justify-between mb-4">
            <span>Итого:</span>
            <span className="text-xl font-bold">{formatPrice(totalPrice())}</span>
          </div>
          <Button type="submit" className="w-full" size="lg">Перейти к оплате</Button>
        </div>
      </form>
    </Card>
  );
};
