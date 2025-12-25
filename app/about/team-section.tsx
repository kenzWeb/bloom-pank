"use client";

import { motion } from "framer-motion";
import { Container, Card } from "@/components/ui";

const team = [
  { name: "Алиса", role: "Основатель", emoji: "👩‍🎨", color: "bg-pink" },
  { name: "Макс", role: "Главный флорист", emoji: "🧑‍🌾", color: "bg-mint" },
  { name: "Соня", role: "Дизайнер", emoji: "👩‍💻", color: "bg-lavender" },
  { name: "Артём", role: "Доставка", emoji: "🚴", color: "bg-peach" },
];

export const TeamSection = () => {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
          Наша команда
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center">
                <div className={`w-20 h-20 ${member.color} border-2 border-black mx-auto mb-4 flex items-center justify-center text-4xl shadow-[4px_4px_0_0_#1A1A1A]`}>
                  {member.emoji}
                </div>
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-sm text-black/60">{member.role}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
