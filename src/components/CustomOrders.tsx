import { ArrowUpRight, KeyRound, PenLine, ToyBrick } from "lucide-react";

import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { WhatsAppIcon } from "./Icons";
import { whatsappLink } from "../lib/contact";

const items = [
  {
    icon: ToyBrick,
    title: "Brinquedos 3D personalizados",
    text: "Peças lúdicas pensadas para presentear, com tema, cor e nome definidos por você.",
  },
  {
    icon: PenLine,
    title: "Papelaria com o seu nome",
    text: "Papelaria personalizada para presentes, lembranças e datas especiais.",
  },
  {
    icon: KeyRound,
    title: "Chaveiros temáticos",
    text: "Chaveiros com iniciais, símbolos e temas do seu jeito — para usar ou colecionar.",
  },
];

const message =
  "Olá, IINOVA 3D! Vim pelo site e gostaria de encomendar uma peça personalizada.";

export default function CustomOrders() {
  return (
    <section id="personalizados" className="relative scroll-mt-20 py-24 lg:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="text-gold/80">03</span>
              <span className="h-px w-6 bg-gold/40" aria-hidden="true" />
              Sob encomenda
            </p>
            <h2 className="mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.035em] text-cream">
              Tem uma ideia?
              <br />
              <span className="font-serif font-normal italic text-gold">A gente faz existir.</span>
            </h2>
            <p className="mt-6 max-w-md text-[14px] leading-[1.8] text-cream-dim">
              Além das peças da coleção, o ateliê cria itens personalizados a partir do seu
              pedido. Conte o tema, a ocasião e o prazo — a gente mostra o caminho possível.
            </p>
            <Magnetic className="mt-8">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Encomendar uma peça
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </Magnetic>
            <p className="mt-4 font-display text-[9px] uppercase tracking-[0.2em] text-muted">
              Envio para todo o Brasil
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="border-t border-white/[0.09]">
            {items.map(({ icon: Icon, title, text }, index) => (
              <li
                key={title}
                className="group grid grid-cols-[auto_1fr] gap-5 border-b border-white/[0.09] py-6 sm:gap-6 sm:py-7"
              >
                <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gold transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[8deg] group-hover:border-gold/45 group-hover:bg-gold/[0.06]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-[15.5px] font-medium tracking-[-0.01em] text-cream">
                      {title}
                    </h3>
                    <span className="font-display text-[9px] tracking-[0.18em] text-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-md text-[12.5px] leading-relaxed text-muted">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-center gap-2 font-display text-[9px] uppercase tracking-[0.18em] text-muted/90">
            <span className="h-px w-5 bg-gold/35" aria-hidden="true" />
            Cada pedido é conversado antes de começar
          </p>
        </Reveal>
      </div>
    </section>
  );
}
