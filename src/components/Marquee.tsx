import { useRef } from "react";
import { useInView } from "motion/react";

const items = [
  "Miniaturas colecionáveis",
  "Decoração de Natal",
  "Presentes personalizados",
  "Papelaria com nome",
  "Chaveiros temáticos",
  "Peças sob encomenda",
];

export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0 });

  return (
    <div
      ref={ref}
      className="marquee relative overflow-hidden border-y border-white/[0.08] bg-white/[0.015] py-4"
    >
      <div
        className="flex w-max animate-marquee"
        style={{ animationPlayState: inView ? "running" : "paused" }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <span key={item} className="flex items-center">
                <span className="whitespace-nowrap px-7 font-display text-[10px] uppercase tracking-[0.26em] text-cream-dim/85">
                  {item}
                </span>
                <span className="h-1 w-1 rotate-45 bg-gold/70" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent"
      />
    </div>
  );
}
