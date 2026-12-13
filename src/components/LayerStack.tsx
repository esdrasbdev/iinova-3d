import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const layers = Array.from({ length: 10 }, (_, index) => index);

type LayerStackProps = {
  className?: string;
};

/**
 * A stack of gold hexagons assembling in depth, the way a 3D print grows layer by layer.
 * Decorative only; paused offscreen and flattened for reduced motion.
 */
export default function LayerStack({ className = "" }: LayerStackProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} style={{ perspective: 900 }}>
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        initial={reduce ? false : { rotateX: 66, rotateZ: -26, opacity: 0 }}
        whileInView={{ rotateX: 58, rotateZ: -18, opacity: 1 }}
        viewport={{ once: true, margin: "-90px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="spin-z absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            animationPlayState: inView ? "running" : "paused",
          }}
        >
          {layers.map((layer) => (
            <motion.div
              key={layer}
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d" }}
              initial={reduce ? false : { z: 0, opacity: 0 }}
              whileInView={{ z: layer * 15, opacity: 0.24 + layer * 0.052 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{
                duration: 0.95,
                delay: 0.2 + layer * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <polygon
                  points="50 3, 93 26.5, 93 73.5, 50 97, 7 73.5, 7 26.5"
                  fill="rgba(221, 179, 122, 0.03)"
                  stroke="rgba(221, 179, 122, 0.72)"
                  strokeWidth="0.5"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
