import Link from "next/link";
import { Instagram, Send, Phone } from "lucide-react";
import { Container } from "@/components/ui";
import { Logo } from "./logo";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Send, href: "#", label: "Telegram" },
  { icon: Phone, href: "tel:+79001234567", label: "Phone" },
];

const footerLinks = [
  { label: "Каталог", href: "/catalog" },
  { label: "Доставка", href: "/delivery" },
  { label: "О нас", href: "/about" },
  { label: "Контакты", href: "/contacts" },
];

export const Footer = () => {
  return (
    <footer className="bg-black text-cream border-t-2 border-black mt-auto">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Logo />
            <p className="mt-4 text-cream/70 max-w-xs">
              Дерзкие цветы для дерзких людей. Доставка по Москве 24/7.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Навигация</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/70 hover:text-acid transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Контакты</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-acid text-black border-2 border-cream flex items-center justify-center hover:bg-pink transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-cream/70">+7 (900) 123-45-67</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-cream/20 text-center text-cream/50 text-sm">
          © 2025 BloomPunk. Все права защищены.
        </div>
      </Container>
    </footer>
  );
};
