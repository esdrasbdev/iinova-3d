import { Layers, MessagesSquare, PackageCheck, PencilRuler } from "lucide-react";

import Reveal from "./Reveal";

const items = [
  {
    icon: Layers,
    title: "Feito sob demanda",
    text: "Cada peça começa depois do pedido, no tempo que o detalhe pede — sem produção em série.",
  },
  {
    icon: PackageCheck,
    title: "Envio para todo o Brasil",
    text: "Embalagem cuidadosa para a peça chegar inteira onde você estiver.",
  },
  {
    icon: PencilRuler,
    title: "Personalização de verdade",
    text: "Cores, nomes e detalhes definidos junto com você, não em catálogo fechado.",
  },
  {
    icon: MessagesSquare,
    title: "Atendimento direto",
    text: "Você conversa com quem modela, imprime e finaliza a peça.",
  },
];

export default function Differentials() {
  return (
    <section
      aria-label="Diferenciais da IINOVA 3D"
      className="border-y border-white/[0.07] bg-white/[0.015] py-16 lg:py-20"
    >
      <div className="container-x grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
        {items.map(({ icon: Icon, title, text }, index) => (
          <Reveal
            key={title}
            delay={index * 0.06}
            className={`lg:px-8 ${index > 0 ? "lg:border-l lg:border-white/[0.08]" : "lg:pl-0"} ${
              index === items.length - 1 ? "lg:pr-0" : ""
            }`}
          >
            <div className="group">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gold transition-all duration-500 group-hover:border-gold/45 group-hover:bg-gold/[0.06] group-hover:[transform:rotateY(20deg)_translateY(-4px)]">
                <Icon className="h-5 w-5" strokeWidth={1.4} />
              </span>
              <h3 className="mt-4 font-display text-[13.5px] font-medium tracking-[-0.01em] text-cream">
                {title}
              </h3>
              <p className="mt-2 max-w-[16rem] text-[12px] leading-relaxed text-muted">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
