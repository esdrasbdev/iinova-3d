import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";

import { formatPrice, type Product } from "../data/products";
import { productMessage, whatsappLink } from "../lib/contact";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

type ProductModalProps = {
  product: Product | null;
  categoryLabel: string;
  onClose: () => void;
};

export default function ProductModal({ product, categoryLabel, onClose }: ProductModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!product) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus?.();
    };
  }, [product, onClose]);

  const price = product ? formatPrice(product.price) : null;

  return (
    <AnimatePresence>
      {product && price ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Fechar detalhes da peça"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-sm"
            tabIndex={-1}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`produto-${product.id}`}
            initial={{ opacity: 0, y: 46, scale: 0.97, rotateX: 7 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 24, scale: 0.985, rotateX: 2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1400 }}
            className="relative z-10 max-h-[92dvh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-t-2xl border border-white/12 bg-ink-soft shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] sm:rounded-2xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-3.5 top-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-cream backdrop-blur-md transition duration-300 hover:rotate-90 hover:border-gold/60 hover:text-gold"
            >
              <X className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <div className="grid md:grid-cols-[0.92fr_1.08fr]">
              <div className="relative bg-panel">
                <img
                  src={product.image}
                  alt={product.alt}
                  width={900}
                  height={1125}
                  className="h-64 w-full object-cover sm:h-80 md:h-full md:min-h-[560px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent md:bg-gradient-to-r md:from-transparent md:to-ink-soft/30"
                />
                <span className="absolute left-4 top-4 bg-cream px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-ink">
                  {categoryLabel}
                </span>
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <p className="eyebrow">Peça IINOVA 3D</p>
                <h2
                  id={`produto-${product.id}`}
                  className="mt-3 text-[clamp(1.8rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-cream"
                >
                  {product.name}
                </h2>
                <p className="mt-2 font-serif text-[1.15rem] italic text-gold/90">
                  {product.subtitle}
                </p>

                <p className="mt-5 text-[13px] leading-[1.8] text-cream-dim">
                  {product.description}
                </p>

                <div className="mt-6 border border-gold/20 bg-gold/[0.055] px-4 py-4">
                  <p className="font-display text-[9px] uppercase tracking-[0.2em] text-gold/80">
                    {product.price ? "Preço publicado no Instagram" : "Valor"}
                  </p>
                  <p className="mt-1.5 font-display text-[22px] font-medium tracking-[-0.02em] text-cream">
                    {price.main}
                    {price.unit ? (
                      <span className="ml-1.5 text-[11px] font-normal tracking-normal text-muted">
                        {price.unit}
                      </span>
                    ) : null}
                  </p>
                  {price.note ? (
                    <p className="mt-1 text-[10.5px] leading-snug text-muted">{price.note}</p>
                  ) : null}
                </div>

                <ul className="mt-6 space-y-2.5">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} />
                      <span className="text-[12.5px] leading-relaxed text-cream-dim">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col gap-2.5">
                  <a
                    href={whatsappLink(productMessage(product.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Tenho interesse
                  </a>
                  <a
                    href={whatsappLink(
                      productMessage(product.name, "Gostaria de solicitar um orçamento."),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost w-full"
                  >
                    Solicitar orçamento
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <a
                    href={`https://www.instagram.com/p/${product.post}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-gold"
                  >
                    <InstagramIcon className="h-3.5 w-3.5" />
                    Ver publicação
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} />
                  </a>
                  <p className="text-[9.5px] leading-snug text-muted/90">
                    Cores e disponibilidade confirmadas no atendimento.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
