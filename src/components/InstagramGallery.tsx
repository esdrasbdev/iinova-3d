import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import Reveal from "./Reveal";
import Tilt from "./Tilt";
import SectionHeading from "./SectionHeading";
import { InstagramIcon } from "./Icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../lib/contact";
import { instagramPosts } from "../data/instagram";

export default function InstagramGallery() {
  const reduce = useReducedMotion();

  return (
    <section
      id="instagram"
      aria-labelledby="instagram-titulo"
      className="relative scroll-mt-20 border-t border-white/[0.07] py-24 lg:py-32"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="instagram-titulo"
            index="04"
            eyebrow="No Instagram"
            title={
              <>
                O ateliê,{" "}
                <span className="font-serif font-normal italic text-gold">todos os dias.</span>
              </>
            }
            description={
              <>
                Bastidores, lançamentos e peças que saem da impressora. Acompanhe{" "}
                <span className="text-cream">{INSTAGRAM_HANDLE}</span>.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? false : { opacity: 0, y: 24, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: Math.min(index * 0.035, 0.26),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative block [transform-perspective:900px]"
              aria-label={`Abrir publicação no Instagram: ${post.caption}`}
            >
              <Tilt className="h-full" max={6} scale={1.014} glareSize={200}>
                <div className="relative overflow-hidden bg-panel">
                  <img
                    src={post.image}
                    alt={post.alt}
                    width={700}
                    height={875}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-gold/30"
                  />
                  <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                    <span className="font-display text-[10px] font-medium uppercase leading-tight tracking-[0.14em] text-cream/90">
                      {post.caption}
                    </span>
                    <span className="flex h-6 w-6 shrink-0 translate-y-1 items-center justify-center text-cream/70 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                    </span>
                  </span>
                </div>
              </Tilt>
            </motion.a>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group"
            >
              <InstagramIcon className="h-4 w-4" />
              Ver mais no Instagram
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </a>
            <p className="font-display text-[9px] uppercase tracking-[0.2em] text-muted/90">
              Imagens publicadas pelo ateliê
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
