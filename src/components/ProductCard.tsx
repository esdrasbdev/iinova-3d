import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

import Tilt from "./Tilt";
import { formatPrice, type Product } from "../data/products";
import { productMessage, whatsappLink } from "../lib/contact";

type ProductCardProps = {
  product: Product;
  categoryLabel: string;
  index?: number;
  onOpen: (product: Product) => void;
};

export default function ProductCard({
  product,
  categoryLabel,
  index = 0,
  onOpen,
}: ProductCardProps) {
  const price = formatPrice(product.price);
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 32, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
        delay: Math.min(index * 0.055, 0.33),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col [transform-perspective:1000px]"
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="relative block w-full text-left"
        aria-label={`Ver detalhes de ${product.name}${product.highlight ? `, ${product.highlight}` : ""}`}
      >
        <Tilt className="h-full" max={5.5} scale={1.012}>
          <div className="relative overflow-hidden bg-panel shadow-[0_32px_70px_-45px_rgba(0,0,0,0.9)] transition-shadow duration-500 group-hover:shadow-[0_48px_90px_-40px_rgba(0,0,0,0.95)]">
            <img
              src={product.image}
              alt={product.alt}
              width={900}
              height={1125}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-gold/30"
            />

            {product.highlight ? (
              <span className="absolute left-3 top-3 bg-cream px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-ink">
                {product.highlight}
              </span>
            ) : null}

            <span
              aria-hidden="true"
              className="absolute bottom-4 left-4 flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.18em] text-cream opacity-0 transition-all duration-500 group-hover:opacity-100"
            >
              <Plus className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
              Ver detalhes
            </span>

            <span
              aria-hidden="true"
              className="absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-cream opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </span>
          </div>
        </Tilt>
      </button>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="font-display text-[9px] uppercase tracking-[0.24em] text-gold/85">
          {categoryLabel}
        </p>
        <h3 className="mt-2 font-display text-[17px] font-medium leading-snug tracking-[-0.015em] text-cream">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="text-left transition-colors duration-300 hover:text-gold"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{product.subtitle}</p>

        <div className="mt-auto">
          <div className="mt-5 border-t border-white/[0.08] pt-4">
            <p className="font-display text-[14px] font-medium tracking-[-0.01em] text-cream">
              {price.main}
              {price.unit ? (
                <span className="ml-1 text-[10px] font-normal tracking-normal text-muted">
                  {price.unit}
                </span>
              ) : null}
            </p>
            {price.note ? (
              <p className="mt-1 text-[10px] leading-snug text-muted/90">{price.note}</p>
            ) : null}

            <div className="mt-4 flex items-center gap-2">
              <a
                href={whatsappLink(productMessage(product.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3 font-display text-[11px] font-semibold text-cream transition-colors duration-300 hover:border-gold/55 hover:bg-gold/[0.07] hover:text-gold max-[359px]:gap-1 max-[359px]:px-2.5 max-[359px]:text-[10.5px]"
              >
                Tenho interesse
                <ArrowUpRight className="h-3.5 w-3.5 max-[359px]:h-3 max-[359px]:w-3" strokeWidth={1.8} />
              </a>
              <a
                href={whatsappLink(
                  productMessage(product.name, "Gostaria de solicitar um orçamento."),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full px-3 font-display text-[10.5px] text-muted transition-colors duration-300 hover:text-gold max-[359px]:px-1.5 max-[359px]:text-[10px]"
              >
                Solicitar orçamento
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
