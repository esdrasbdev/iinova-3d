import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, genericMessage, whatsappLink } from "../lib/contact";

const subjects = [
  "Miniaturas de Natal",
  "Peças religiosas",
  "Brinquedo personalizado",
  "Papelaria com meu nome",
  "Chaveiro temático",
  "Outro pedido",
];

export default function Contact() {
  const [subject, setSubject] = useState(subjects[0]);
  const [detail, setDetail] = useState("");

  const message = [
    "Olá, IINOVA 3D! Vim pelo site.",
    `Assunto: ${subject}.`,
    detail.trim() ? "" : null,
    detail.trim() || null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="contato-titulo"
            index="06"
            eyebrow="Contato"
            title={
              <>
                Vamos tirar a ideia{" "}
                <span className="font-serif font-normal italic text-gold">do papel?</span>
              </>
            }
            description="Atendimento pelo WhatsApp e pelo direct do Instagram. Enviamos para todo o Brasil."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div>
              <a
                href={whatsappLink(genericMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-5 border-b border-white/[0.09] py-5"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-cream transition-colors duration-300 group-hover:border-gold/45 group-hover:text-gold">
                    <WhatsAppIcon className="h-[17px] w-[17px]" />
                  </span>
                  <span>
                    <span className="block font-display text-[9px] uppercase tracking-[0.2em] text-gold/85">
                      WhatsApp
                    </span>
                    <span className="mt-1 block font-display text-[15px] font-medium text-cream">
                      Falar com o ateliê
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  strokeWidth={1.7}
                />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-5 border-b border-white/[0.09] py-5"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-cream transition-colors duration-300 group-hover:border-gold/45 group-hover:text-gold">
                    <InstagramIcon className="h-[17px] w-[17px]" />
                  </span>
                  <span>
                    <span className="block font-display text-[9px] uppercase tracking-[0.2em] text-gold/85">
                      Instagram
                    </span>
                    <span className="mt-1 block font-display text-[15px] font-medium text-cream">
                      {INSTAGRAM_HANDLE}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  strokeWidth={1.7}
                />
              </a>

              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-display text-[9px] uppercase tracking-[0.2em] text-muted">
                    Envio
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-cream-dim">
                    Para todo o Brasil, com embalagem cuidadosa.
                  </p>
                </div>
                <div>
                  <p className="font-display text-[9px] uppercase tracking-[0.2em] text-muted">
                    Pedidos
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-cream-dim">
                    Feitos sob demanda, combinados no atendimento.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-white/10 bg-panel p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-[17px] font-medium tracking-[-0.01em] text-cream">
                Monte sua mensagem
              </h3>
              <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-muted">
                Escolha o assunto e conte os detalhes. O link abre o WhatsApp com tudo
                preenchido — você decide se envia.
              </p>

              <div className="mt-7 space-y-6">
                <div>
                  <label
                    htmlFor="assunto"
                    className="block font-display text-[9px] uppercase tracking-[0.2em] text-muted"
                  >
                    Assunto
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="assunto"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      className="w-full appearance-none border-b border-white/15 bg-transparent pb-2.5 pr-8 font-sans text-[13.5px] text-cream focus:border-gold focus:outline-none"
                    >
                      {subjects.map((item) => (
                        <option key={item} value={item} className="bg-ink text-cream">
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-0.5 h-4 w-4 text-muted"
                      strokeWidth={1.6}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="detalhes"
                    className="block font-display text-[9px] uppercase tracking-[0.2em] text-muted"
                  >
                    Detalhes <span className="normal-case tracking-normal text-muted">(opcional)</span>
                  </label>
                  <textarea
                    id="detalhes"
                    value={detail}
                    onChange={(event) => setDetail(event.target.value)}
                    rows={4}
                    placeholder="Ocasião, cores, quantidade, prazo…"
                    className="mt-2 w-full resize-none border-b border-white/15 bg-transparent pb-2.5 font-sans text-[13.5px] leading-relaxed text-cream placeholder:text-muted/50 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <Magnetic className="mt-8 w-full">
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Enviar pelo WhatsApp
                </a>
              </Magnetic>

              <p className="mt-4 text-center font-display text-[9px] uppercase tracking-[0.16em] text-muted/90">
                Nada é enviado sem a sua confirmação
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
