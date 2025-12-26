import { Truck, Clock, MapPin, Gift } from "lucide-react";
import { Container, Card, Badge } from "@/components/ui";
import { DeliveryFAQ } from "./delivery-faq";

export const metadata = {
  title: "Доставка — BloomPunk",
  description: "Условия доставки цветов по Москве и области",
};

const deliveryOptions = [
  { icon: Truck, title: "Экспресс", time: "2 часа", price: "Бесплатно от 3000₽", color: "bg-acid" },
  { icon: Clock, title: "В тот же день", time: "4-6 часов", price: "300₽", color: "bg-mint" },
  { icon: MapPin, title: "По области", time: "На следующий день", price: "500₽", color: "bg-lavender" },
  { icon: Gift, title: "Самовывоз", time: "Через 1 час", price: "Бесплатно", color: "bg-peach" },
];

export default function DeliveryPage() {
  return (
    <section className="py-12">
      <Container>
        <div className="text-center mb-12">
          <Badge variant="acid" className="mb-4">Доставка 24/7</Badge>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Доставим цветы в любое время</h1>
          <p className="text-lg text-black/70 max-w-2xl mx-auto">
            Работаем круглосуточно без выходных. Доставляем по Москве и Московской области.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {deliveryOptions.map((option) => (
            <Card key={option.title} className="text-center">
              <div className={`w-16 h-16 ${option.color} border-2 border-black mx-auto mb-4 flex items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]`}>
                <option.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">{option.title}</h3>
              <p className="text-black/60 mb-2">{option.time}</p>
              <p className="font-bold text-pink">{option.price}</p>
            </Card>
          ))}
        </div>

        <DeliveryFAQ />
      </Container>
    </section>
  );
}
