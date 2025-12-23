import { Container } from "@/components/ui";
import { CheckoutSteps } from "./checkout-steps";

export const metadata = {
  title: "Оформление заказа — BloomPunk",
  description: "Выберите способ оплаты и завершите заказ",
};

export default function CheckoutPage() {
  return (
    <section className="py-12">
      <Container size="md">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Оформление заказа</h1>
        <CheckoutSteps />
      </Container>
    </section>
  );
}
