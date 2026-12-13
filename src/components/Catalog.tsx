import { useCallback, useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { categories, products, type CategoryId, type Product } from "../data/products";

type FilterId = "todos" | CategoryId;

const categoryLabels: Record<CategoryId, string> = {
  natal: "Natal",
  fe: "Fé & devoção",
};

export default function Catalog() {
  const [filter, setFilter] = useState<FilterId>("todos");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(
    () => (filter === "todos" ? products : products.filter((item) => item.category === filter)),
    [filter],
  );

  const countFor = useCallback(
    (id: FilterId) =>
      id === "todos" ? products.length : products.filter((item) => item.category === id).length,
    [],
  );

  const close = useCallback(() => setSelected(null), []);

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-titulo"
      className="relative scroll-mt-20 border-y border-white/[0.07] bg-[#080b12] py-24 lg:py-32"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="catalogo-titulo"
            index="02"
            eyebrow="Coleção"
            title={
              <>
                Peças que já{" "}
                <span className="font-serif font-normal italic text-gold">ganharam forma.</span>
              </>
            }
            description="Uma seleção publicada no Instagram. Cores, tamanhos e disponibilidade são confirmados no atendimento."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-5 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar peças por categoria">
              {categories.map((category) => {
                const active = filter === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setFilter(category.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-[11px] font-medium tracking-[0.02em] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                      active
                        ? "border-cream bg-cream text-ink"
                        : "border-white/12 text-cream-dim hover:border-gold/45 hover:text-gold"
                    }`}
                  >
                    {category.label}
                    <span
                      className={`text-[9px] tabular-nums ${
                        active ? "text-ink/55" : "text-muted"
                      }`}
                    >
                      {String(countFor(category.id)).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              className="font-display text-[10px] uppercase tracking-[0.2em] text-muted"
              aria-live="polite"
            >
              <motion.span
                key={filtered.length}
                initial={{ opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block tabular-nums"
              >
                {String(filtered.length).padStart(2, "0")}
              </motion.span>{" "}
              {filtered.length === 1 ? "peça" : "peças"}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-11 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryLabels[product.category]}
                index={index}
                onOpen={setSelected}
              />
            ))}
          </motion.div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center">
            <p className="max-w-xl text-[13px] leading-relaxed text-cream-dim">
              <span className="text-cream">Não encontrou o que procura?</span> Também criamos
              peças sob encomenda, com cores e detalhes definidos junto com você.
            </p>
            <a
              href="#personalizados"
              className="group inline-flex items-center gap-2 font-display text-[12px] font-semibold text-gold"
            >
              Ver encomendas
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </a>
          </div>
        </Reveal>
      </div>

      <ProductModal
        product={selected}
        categoryLabel={selected ? categoryLabels[selected.category] : ""}
        onClose={close}
      />
    </section>
  );
}
