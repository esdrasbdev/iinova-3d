import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  className?: string;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`border-t border-white/[0.09] pt-7 ${className}`}>
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-gold/80">{index}</span>
            <span className="h-px w-6 bg-gold/40" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
          <h2
            id={id}
            className="mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-cream"
          >
            {title}
          </h2>
        </div>
        {description ? (
          <p className="max-w-sm text-[13.5px] leading-relaxed text-cream-dim md:text-right">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
