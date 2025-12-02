import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  phone: z.string().min(10, "Введите корректный номер"),
  email: z.string().email("Введите корректный email"),
  address: z.string().min(5, "Введите адрес доставки"),
  date: z.string().min(1, "Выберите дату"),
  time: z.string().min(1, "Выберите время"),
  comment: z.string().optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
