import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. Keep it low so the surface still reads as a print. */
  max?: number;
  scale?: number;
  glare?: boolean;
  glareSize?: number;
};

/**
 * Pointer-driven 3D tilt that keeps the interactive element itself still:
 * the pointer target is the outer node, only the inner surface rotates.
 */
export default function Tilt({
  children,
  className = "",
  max = 5,
  scale = 1.006,
  glare = true,
  glareSize = 280,
}: TiltProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const idle = { stiffness: 210, damping: 26, mass: 0.5 };
  const x = useSpring(pointerX, idle);
  const y = useSpring(pointerY, idle);

  const rotateY = useTransform(x, [0, 1], [-max, max]);
  const rotateX = useTransform(y, [0, 1], [max, -max]);
  const glareX = useTransform(x, (value) => `${(value * 100).toFixed(2)}%`);
  const glareY = useTransform(y, (value) => `${(value * 100).toFixed(2)}%`);
  const glareBackground = useMotionTemplate`radial-gradient(${glareSize}px circle at ${glareX} ${glareY}, rgba(242, 234, 219, 0.14), transparent 62%)`;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const onPointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`tilt scene ${className}`}
    >
      <motion.div
        className="preserve-3d relative h-full w-full"
        style={reduce ? undefined : { rotateX, rotateY }}
        whileHover={reduce ? undefined : { scale }}
        transition={{ type: "spring", stiffness: 260, damping: 25 }}
      >
        {children}
        {glare ? (
          <motion.span
            aria-hidden="true"
            className="tilt-glare pointer-events-none absolute inset-0 z-20"
            style={reduce ? undefined : { background: glareBackground }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
