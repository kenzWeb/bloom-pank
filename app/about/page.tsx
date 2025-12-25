import { Container, Card, Badge } from "@/components/ui";
import { TeamSection } from "./team-section";
import { ValuesSection } from "./values-section";

export const metadata = {
  title: "О нас — BloomPunk",
  description: "История бренда BloomPunk и наша команда",
};

export default function AboutPage() {
  return (
    <>
      <section className="py-12 md:py-20">
        <Container>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge variant="pink" className="mb-4">EST. 2020</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Мы — <span className="bg-acid px-2">BloomPunk</span>
              </h1>
              <p className="text-lg text-black/70 mb-6">
                Мы создали BloomPunk, потому что устали от скучных букетов.
                Наша миссия — делать цветы такими же дерзкими и яркими, как вы сами.
              </p>
              <p className="text-lg text-black/70">
                Каждый букет — это маленький бунт против обыденности.
                Мы сочетаем несочетаемое, экспериментируем с цветами и формами,
                и создаём композиции, которые запоминаются.
              </p>
            </div>

            <Card className="bg-pink p-8 text-center">
              <div className="text-6xl mb-4">🌸</div>
              <p className="text-2xl font-bold">5000+</p>
              <p className="text-black/70">доставленных букетов</p>
            </Card>
          </div>
        </Container>
      </section>

      <ValuesSection />
      <TeamSection />
    </>
  );
}
