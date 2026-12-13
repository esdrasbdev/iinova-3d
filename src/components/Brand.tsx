type BrandProps = {
  className?: string;
  showTagline?: boolean;
};

export default function Brand({ className = "", showTagline = true }: BrandProps) {
  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <img
        src="/images/logo-mark.png"
        alt=""
        width={34}
        height={36}
        className="h-9 w-auto object-contain transition-transform duration-500 group-hover:[transform:perspective(320px)_rotateY(16deg)_scale(1.05)]"
      />
      <span className="flex flex-col">
        <span className="font-display text-[16px] font-semibold leading-none tracking-[0.01em] text-cream">
          IINOVA<span className="text-blue">3D</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 font-display text-[7px] font-medium uppercase leading-none tracking-[0.3em] text-muted">
            Ideias que ganham forma
          </span>
        ) : null}
      </span>
    </a>
  );
}
