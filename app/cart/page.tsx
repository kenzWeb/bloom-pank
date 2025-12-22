import { Container } from "@/components/ui";
import { CartContent } from "./cart-content";
import { CheckoutForm } from "./checkout-form";

export const metadata = {
  title: "Корзина — BloomPunk",
  description: "Оформление заказа",
};

export default function CartPage() {
  return (
    <section className="py-12">
      <Container>
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Корзина</h1>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          <CartContent />
          <CheckoutForm />
        </div>
      </Container>
    </section>
  );
}
