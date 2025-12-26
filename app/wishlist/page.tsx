import { Container } from "@/components/ui";
import { WishlistContent } from "./wishlist-content";

export const metadata = {
  title: "Избранное — BloomPunk",
  description: "Ваши избранные букеты и цветы",
};

export default function WishlistPage() {
  return (
    <section className="py-12">
      <Container>
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Избранное</h1>
        <WishlistContent />
      </Container>
    </section>
  );
}
