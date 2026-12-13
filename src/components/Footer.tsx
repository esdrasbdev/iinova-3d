import { ArrowUp } from "lucide-react";

import Brand from "./Brand";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, genericMessage, whatsappLink } from "../lib/contact";

const nav = [
  { href: "#sobre", label: "O ateliê" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#personalizados", label: "Sob encomenda" },
  { href: "#instagram", label: "Instagram" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070a]">
      <div className="container-x py-14 lg:py-16">
        <div className="grid gap-12 md:grid-cols-[1.35fr_0.7fr_0.95fr]">
          <div>
            <Brand />
            <p className="mt-5 max-w-xs text-[12.5px] leading-relaxed text-muted">
              Miniaturas, decoração e presentes personalizados em impressão 3D. Ideias que
              ganham forma, peça por peça.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={whatsappLink(genericMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com a IINOVA 3D no WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream-dim transition-colors hover:border-gold/50 hover:text-gold"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir o Instagram da IINOVA 3D"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream-dim transition-colors hover:border-gold/50 hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <p className="font-display text-[9px] uppercase tracking-[0.22em] text-muted">Navegar</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-display text-[12.5px] text-cream-dim transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-[9px] uppercase tracking-[0.22em] text-muted">Canais</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={whatsappLink(genericMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-[12.5px] text-cream-dim transition-colors hover:text-gold"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-[12.5px] text-cream-dim transition-colors hover:text-gold"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
              <li className="pt-1 font-display text-[10px] uppercase tracking-[0.14em] text-muted/90">
                Envio para todo o Brasil
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] text-muted">
            © {new Date().getFullYear()} IINOVA 3D. Todos os direitos reservados.
          </p>
          <p className="max-w-md text-[10px] leading-relaxed text-muted/90">
            Imagens publicadas pelo ateliê no Instagram. Peças artesanais podem apresentar
            pequenas variações de cor e acabamento.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-gold"
          >
            Topo
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </footer>
  );
}
