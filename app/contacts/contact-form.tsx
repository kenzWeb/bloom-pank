"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { useToastStore } from "@/store/toast";
import { Card, Button, Input, Textarea } from "@/components/ui";

const contactSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  email: z.string().email("Введите корректный email"),
  message: z.string().min(10, "Минимум 10 символов"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const addToast = useToastStore((state) => state.addToast);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log("Contact form:", data);
    addToast("Сообщение отправлено! Мы скоро свяжемся с вами");
    reset();
  };

  return (
    <Card hover={false}>
      <h2 className="text-xl font-bold mb-6">Напишите нам</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Input {...register("name")} placeholder="Ваше имя" error={!!errors.name} />
          {errors.name && <p className="text-coral text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <Input {...register("email")} type="email" placeholder="Email" error={!!errors.email} />
          {errors.email && <p className="text-coral text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Textarea {...register("message")} placeholder="Ваше сообщение" error={!!errors.message} className="min-h-[150px]" />
          {errors.message && <p className="text-coral text-sm mt-1">{errors.message.message}</p>}
        </div>

        <Button type="submit" className="w-full" size="lg">
          <Send className="w-4 h-4 mr-2" />
          Отправить
        </Button>
      </form>
    </Card>
  );
};
