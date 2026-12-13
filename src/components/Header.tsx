import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import Brand from "./Brand";
import Magnetic from "./Magnetic";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { INSTAGRAM_URL, genericMessage, whatsappLink } from "../lib/contact";

const links = [
  { href: "#sobre", label: "O ateliê" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#personalizados", label: "Sob encomenda" },
  { href: "#instagram", label: "Instagram" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      (previousFocus ?? menuButtonRef.current)?.focus?.();
    };
  }, [open]);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-semibold focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-white/[0.08] bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-[74px] items-center justify-between gap-6 lg:h-[80px]">
          <Brand />

          <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline font-display text-[12px] font-medium tracking-[0.04em] text-cream-dim hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir o Instagram da IINOVA 3D"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream-dim transition-colors duration-300 hover:border-gold/50 hover:text-gold md:inline-flex"
            >
              <InstagramIcon className="h-[15px] w-[15px]" />
            </a>
            <span className="hidden sm:inline-flex">
              <Magnetic>
                <a
                  href={whatsappLink(genericMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-5 !py-2.5 !text-[12px]"
                >
                  <WhatsAppIcon className="h-[14px] w-[14px]" />
                  Solicitar orçamento
                </a>
              </Magnetic>
            </span>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-cream transition-colors hover:border-gold/50 hover:text-gold lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
        <motion.span
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold/10 via-gold/70 to-gold"
        />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink lg:hidden"
          >
            <div className="container-x flex h-[74px] shrink-0 items-center justify-between">
              <Brand />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-cream transition-colors hover:border-gold/50 hover:text-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav
              aria-label="Navegação mobile"
              className="container-x flex flex-1 flex-col justify-center gap-1 py-8"
            >
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.055, duration: 0.5 }}
                  className="group flex items-baseline justify-between border-b border-white/[0.07] py-4"
                >
                  <span className="font-serif text-[2rem] italic leading-none text-cream transition-colors group-hover:text-gold">
                    {link.label}
                  </span>
                  <span className="font-display text-[10px] tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="container-x flex shrink-0 flex-col gap-3 pb-10">
              <a
                href={whatsappLink(genericMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Solicitar orçamento
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-ghost w-full"
              >
                <InstagramIcon className="h-4 w-4" />
                @iinova_3d
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
