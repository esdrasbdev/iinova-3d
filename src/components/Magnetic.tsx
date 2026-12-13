import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** Maximum travel in pixels. Kept small so the control never dodges the pointer. */
  strength?: number;
};

/** Pulls a control a few pixels toward the pointer, then springs it home. */
export default function Magnetic({ children, className = "", strength = 5 }: MagneticProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const spring = { stiffness: 190, damping: 18, mass: 0.35 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * strength);
    y.set(Math.max(-1, Math.min(1, dy)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={`inline-flex ${className}`}
    >
      <motion.span style={{ x, y }} className="inline-flex h-full w-full">
        {children}
      </motion.span>
    </span>
  );
}
