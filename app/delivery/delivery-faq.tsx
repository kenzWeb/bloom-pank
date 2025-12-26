"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Как быстро вы доставите заказ?",
    a: "Экспресс-доставка по Москве — от 2 часов. При заказе до 18:00 доставим в тот же день. По области — на следующий день.",
  },
  {
    q: "Можно ли заказать доставку на определённое время?",
    a: "Да! При оформлении заказа вы можете выбрать удобный интервал: утро (9-12), день (12-18) или вечер (18-22).",
  },
  {
    q: "Что делать, если получателя нет дома?",
    a: "Курьер позвонит за 30 минут до доставки. Если получатель недоступен, мы можем оставить букет соседям или в пункте выдачи.",
  },
  {
    q: "Как сохранить свежесть букета?",
    a: "Мы прилагаем инструкцию по уходу. Главное — подрезать стебли под углом, менять воду каждый день и не ставить на прямое солнце.",
  },
  {
    q: "Можно ли вернуть или обменять букет?",
    a: "Если букет вам не понравился или повреждён при доставке — мы заменим его бесплатно или вернём деньги в течение 24 часов.",
  },
];

export const DeliveryFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Частые вопросы</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <Card key={index} hover={false} className="overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
            >
              <span className="font-bold pr-4">{faq.q}</span>
              <ChevronDown className={cn("w-5 h-5 shrink-0 transition-transform", openIndex === index && "rotate-180")} />
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-black/70">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        ))}
      </div>
    </div>
  );
};
