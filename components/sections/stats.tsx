"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container, Card } from "@/components/ui";

const stats = [
  { value: 5000, suffix: "+", label: "Доставленных букетов", color: "bg-pink" },
  { value: 98, suffix: "%", label: "Довольных клиентов", color: "bg-mint" },
  { value: 2, suffix: "ч", label: "Среднее время доставки", color: "bg-acid" },
  { value: 24, suffix: "/7", label: "Работаем круглосуточно", color: "bg-lavender" },
];

const useCounter = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
};

export const Stats = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-12 md:py-16" ref={ref}>
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`${stat.color} text-center py-8`}>
                <StatNumber value={stat.value} suffix={stat.suffix} animate={isInView} />
                <p className="text-sm font-medium text-black/70 mt-2">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

const StatNumber = ({ value, suffix, animate }: { value: number; suffix: string; animate: boolean }) => {
  const count = useCounter(value, 2000, animate);
  return <div className="text-4xl md:text-5xl font-bold">{count}{suffix}</div>;
};
