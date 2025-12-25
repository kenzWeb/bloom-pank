import { MapPin, Phone, Mail, Clock, Send, Instagram } from "lucide-react";
import { Container, Card } from "@/components/ui";
import { ContactForm } from "./contact-form";

export const metadata = {
  title: "Контакты — BloomPunk",
  description: "Свяжитесь с нами любым удобным способом",
};

const contactInfo = [
  { icon: MapPin, label: "Адрес", value: "Москва, ул. Цветочная, 42", color: "bg-pink" },
  { icon: Phone, label: "Телефон", value: "+7 (900) 123-45-67", href: "tel:+79001234567", color: "bg-mint" },
  { icon: Mail, label: "Email", value: "hello@bloompunk.ru", href: "mailto:hello@bloompunk.ru", color: "bg-lavender" },
  { icon: Clock, label: "Режим работы", value: "Круглосуточно, 24/7", color: "bg-peach" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
];

export default function ContactsPage() {
  return (
    <section className="py-12">
      <Container>
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Контакты</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((item) => (
                <Card key={item.label} hover={false}>
                  <div className={`w-12 h-12 ${item.color} border-2 border-black flex items-center justify-center mb-3`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm text-black/60">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="font-bold hover:text-pink transition-colors">{item.value}</a>
                  ) : (
                    <p className="font-bold">{item.value}</p>
                  )}
                </Card>
              ))}
            </div>

            <Card hover={false}>
              <h3 className="font-bold mb-4">Мы в соцсетях</h3>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-12 h-12 bg-acid border-2 border-black flex items-center justify-center hover:bg-pink transition-colors"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </Card>

            <Card hover={false} className="bg-black text-cream">
              <div className="aspect-video bg-black/50 border-2 border-cream/20 flex items-center justify-center">
                <MapPin className="w-12 h-12 text-acid" />
                <span className="ml-2">Карта</span>
              </div>
            </Card>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
