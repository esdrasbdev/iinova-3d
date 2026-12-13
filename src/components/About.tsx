import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    title: "Conversa e referência",
    text: "Você conta a ideia, o uso e o prazo. Alinhamos cores, tamanho e possibilidades antes de começar.",
  },
  {
    title: "Modelagem e impressão",
    text: "A peça é preparada e impressa camada por camada, no tempo que cada detalhe pede.",
  },
  {
    title: "Acabamento e envio",
    text: "Cada unidade passa por acabamento manual e embalagem cuidadosa antes de seguir viagem.",
  },
];

export default function About() {
  const reduce = useReducedMotion();
  const mediaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-16, 16]);

  return (
    <section id="sobre" className="relative scroll-mt-24 py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="O ateliê"
          title={
            <>
              Transformamos ideias{" "}
              <span className="font-serif font-normal italic text-gold">em objetos.</span>
            </>
          }
          description="Impressão 3D feita sob demanda, com acabamento cuidado e conversa direta do começo ao fim."
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal>
            <figure className="relative mx-auto max-w-[620px] lg:mx-0 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-full w-full border border-gold/20 sm:-left-4 sm:-top-4"
              />
              <div ref={mediaRef} className="relative overflow-hidden">
                <motion.img
                  src="/images/about/atelier.webp"
                  alt="Miniaturas e peças de Natal produzidas pela IINOVA 3D reunidas em uma bandeja"
                  width={1250}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  initial={reduce ? false : { opacity: 0, scale: 1.14 }}
                  whileInView={{ opacity: 1, scale: 1.08 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  style={reduce ? undefined : { y: imageY }}
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
              <figcaption className="mt-5 flex items-center gap-3 font-display text-[9px] uppercase tracking-[0.2em] text-muted">
                <span className="h-px w-6 bg-gold/40" aria-hidden="true" />
                Peças produzidas no ateliê
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col justify-between gap-12">
            <Reveal delay={0.08}>
              <div className="max-w-xl space-y-5 text-[14.5px] leading-[1.85] text-cream-dim">
                <p>
                  A IINOVA 3D é um ateliê de impressão 3D. Produzimos brinquedos
                  personalizados, papelaria com o seu nome, chaveiros temáticos, miniaturas
                  colecionáveis e peças de decoração.
                </p>
                <p>
                  Tudo é feito sob demanda: você fala direto com quem produz, participa das
                  escolhas e recebe uma peça pensada para o seu pedido — não uma linha de
                  estoque.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <ol className="border-t border-white/[0.09]">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[2rem_1fr] gap-5 border-b border-white/[0.09] py-5"
                  >
                    <span className="pt-0.5 font-display text-[10px] tracking-[0.16em] text-gold">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-cream">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
