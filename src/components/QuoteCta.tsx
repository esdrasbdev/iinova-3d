import { ArrowUpRight } from "lucide-react";

import LayerStack from "./LayerStack";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { INSTAGRAM_URL, genericMessage, whatsappLink } from "../lib/contact";

export default function QuoteCta() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden border border-white/10 bg-[#07132a]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(115%_130%_at_8%_0%,#0e3f9e_0%,#081f4c_42%,#060a12_78%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40 [mask-image:linear-gradient(to_left,black,transparent_85%)]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                WebkitMaskImage: "linear-gradient(to left, black, transparent 85%)",
              }}
            />

            <LayerStack className="absolute right-2 top-1/2 hidden h-[400px] w-[400px] -translate-y-1/2 lg:block xl:right-6" />

            <div className="relative px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
              <p className="eyebrow flex items-center gap-3">
                <span className="text-gold/80">05</span>
                <span className="h-px w-6 bg-gold/40" aria-hidden="true" />
                Orçamento
              </p>

              <h2 className="mt-6 max-w-2xl text-[clamp(2.3rem,5vw,4.1rem)] font-medium leading-[1.0] tracking-[-0.04em] text-cream">
                Sua ideia,
                <br />
                <span className="font-serif font-normal italic text-gold-soft">
                  camada por camada.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-[14px] leading-[1.8] text-cream/75">
                Conte o que você quer criar. Respondemos com opções de cor, prazo e valor —
                pelo WhatsApp, sem compromisso.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={whatsappLink(genericMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-light group"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Solicitar orçamento
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                  </a>
                </Magnetic>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost border-white/25"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Ver o Instagram
                </a>
              </div>

              <p className="mt-8 font-display text-[9px] uppercase tracking-[0.2em] text-cream/45">
                Atendimento pelo WhatsApp e Instagram · Envio para todo o Brasil
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
