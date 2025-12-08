"use client";

import { Flower2, Truck, Star, Gift } from "lucide-react";

const items = [
  { icon: Flower2, text: "Свежие цветы каждый день" },
  { icon: Truck, text: "Доставка за 2 часа" },
  { icon: Star, text: "Рейтинг 4.9 на Яндекс" },
  { icon: Gift, text: "Скидка 15% по коду BLOOM15" },
];

export const Marquee = () => {
  return (
    <div className="bg-black text-cream py-2 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center mx-8">
            <item.icon className="w-4 h-4 text-acid mr-2" />
            <span className="text-sm font-medium">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
