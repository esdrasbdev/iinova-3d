import { useRef, type PointerEvent } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowDown, Sparkles } from "lucide-react";

import Magnetic from "./Magnetic";
import { WhatsAppIcon } from "./Icons";
import { genericMessage, whatsappLink } from "../lib/contact";

const markers = ["Peças sob demanda", "Envio para todo o Brasil", "Atendimento direto"];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const copyStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const copyItem: Variants = {
  hidden: { opacity: 0, y: 24, rotateX: 6 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease } },
};

const titleItem: Variants = {
  hidden: { opacity: 0, y: 32, rotateX: 8 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.95, ease } },
};

function Wipe({ delay }: { delay: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-0 z-10 bg-ink"
      initial={{ y: "0%" }}
      animate={{ y: "-101%" }}
      transition={{ duration: 1.15, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </motion.span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.05 });

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const spring = { stiffness: 120, damping: 22, mass: 0.6 };
  const x = useSpring(pointerX, spring);
  const y = useSpring(pointerY, spring);

  const rotateY = useTransform(x, [0, 1], [-6.5, 6.5]);
  const rotateX = useTransform(y, [0, 1], [5, -5]);
  const mainX = useTransform(x, [0, 1], [9, -9]);
  const mainY = useTransform(y, [0, 1], [7, -7]);
  const frontX = useTransform(x, [0, 1], [-18, 18]);
  const frontY = useTransform(y, [0, 1], [-11, 11]);
  const badgeX = useTransform(x, [0, 1], [5, -5]);
  const badgeY = useTransform(y, [0, 1], [3, -3]);
  const glowX = useTransform(x, (value) => `${(value * 100).toFixed(2)}%`);
  const glowY = useTransform(y, (value) => `${(value * 100).toFixed(2)}%`);
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${glowX} ${glowY}, rgba(47, 123, 255, 0.11), transparent 66%)`;

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const onPointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="drift-slow absolute right-[-12%] top-[-18%] h-[560px] w-[560px] rounded-full bg-blue/[0.14] blur-[150px]"
          style={{ animationPlayState: inView ? "running" : "paused" }}
        />
        <div
          className="drift-slow absolute bottom-[-24%] left-[-14%] h-[480px] w-[480px] rounded-full bg-gold/[0.09] blur-[130px]"
          style={{ animationPlayState: inView ? "running" : "paused", animationDelay: "-9s" }}
        />
        <div className="hero-grid absolute inset-0" />
        <motion.div className="absolute inset-0 hidden lg:block" style={{ background: spotlight }} />
      </div>

      <div className="container-x grid items-center gap-14 pb-20 pt-28 sm:pt-32 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-28 lg:pt-36">
        <motion.div
          className="relative z-10"
          variants={copyStagger}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.p
            variants={copyItem}
            className="eyebrow flex items-center gap-3 [transform-perspective:800px]"
          >
            <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
            Ateliê de impressão 3D · Brasil
          </motion.p>

          <motion.h1
            variants={titleItem}
            className="mt-6 text-[clamp(3.15rem,7.6vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.045em] text-cream [transform-perspective:900px]"
          >
            Ideias que
            <br />
            <span className="font-serif text-[1.06em] font-normal italic leading-[1.02] tracking-[-0.02em] text-gold">
              ganham forma.
            </span>
          </motion.h1>

          <motion.p
            variants={copyItem}
            className="mt-7 max-w-[31rem] text-[14.5px] leading-[1.8] text-cream-dim sm:text-[15.5px]"
          >
            Miniaturas, decoração e presentes personalizados, produzidos peça por peça
            em impressão 3D. Do primeiro esboço ao objeto que fica na sua casa.
          </motion.p>

          <motion.div
            variants={copyItem}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Magnetic className="w-full sm:w-auto">
              <a href="#catalogo" className="btn-primary group w-full sm:w-auto">
                Explorar o catálogo
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </Magnetic>
            <a
              href={whatsappLink(genericMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#4ade80]" />
              Falar no WhatsApp
            </a>
          </motion.div>

          <motion.ul
            variants={copyItem}
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/[0.09] pt-6"
          >
            {markers.map((marker, index) => (
              <li key={marker} className="flex items-center gap-3">
                {index > 0 ? (
                  <span className="hidden text-gold/40 sm:inline" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <span className="font-display text-[10px] uppercase tracking-[0.18em] text-muted">
                  {marker}
                </span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div
          className="relative mx-auto w-full max-w-[460px] pb-6 sm:max-w-[520px] lg:max-w-none"
          style={{ perspective: 1200 }}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="preserve-3d relative"
          >
            <motion.div
              className="preserve-3d relative"
              style={reduce ? undefined : { rotateX, rotateY }}
            >
              <motion.figure
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.18, ease }}
                style={reduce ? undefined : { x: mainX, y: mainY }}
                className="relative ml-auto w-[88%] lg:w-[86%]"
              >
                <div className="relative overflow-hidden bg-panel shadow-[0_60px_120px_-50px_rgba(0,0,0,0.95)]">
                  <img
                    src="/images/hero-nossa-senhora.webp"
                    alt="Nossa Senhora em impressão 3D, com manto texturizado, auréola dourada e porta-vela aceso"
                    width={1200}
                    height={1500}
                    fetchPriority="high"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 ring-1 ring-inset ring-white/10"
                  />
                  {reduce ? null : <Wipe delay={0.35} />}
                </div>
                <figcaption className="mt-4 flex items-start justify-end pl-[40%] text-right">
                  <span className="font-display text-[9px] uppercase leading-[1.7] tracking-[0.2em] text-muted">
                    Nossa Senhora
                    <br />
                    <span className="text-muted/90">Manto texturizado</span>
                    <br />
                    <span className="text-muted/90">Porta-vela</span>
                  </span>
                </figcaption>
              </motion.figure>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease }}
                style={reduce ? undefined : { x: frontX, y: frontY, z: 70 }}
                className="absolute bottom-2 left-0 w-[43%] sm:w-[42%]"
              >
                <div
                  className="float-slow border-[5px] border-ink shadow-[0_36px_80px_-28px_rgba(0,0,0,0.9)]"
                  style={{ animationPlayState: inView ? "running" : "paused" }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src="/images/hero-casinha.webp"
                      alt="Casinha de Natal iluminada, peça decorativa em impressão 3D"
                      width={760}
                      height={950}
                      loading="eager"
                      className="aspect-[4/5] w-full object-cover"
                    />
                    {reduce ? null : <Wipe delay={0.55} />}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.55, ease }}
                style={reduce ? undefined : { x: badgeX, y: badgeY, z: 95 }}
                className="absolute left-[36%] top-[7%] hidden sm:block"
              >
                <div
                  className="float-slow-alt flex items-center gap-2 rounded-full border border-white/12 bg-ink/65 px-3.5 py-2 backdrop-blur-md"
                  style={{ animationPlayState: inView ? "running" : "paused" }}
                >
                  <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
                  <span className="font-display text-[9px] uppercase tracking-[0.2em] text-cream-dim">
                    Feito camada por camada
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
