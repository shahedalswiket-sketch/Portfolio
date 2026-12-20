type Props = {
  /**
   * "full": SH monogram beside the Arabic and English names.
   * "hero": the same layout in the color theme's accent, animated in (homepage hero).
   * "mark": the SH monogram only.
   */
  variant?: "full" | "hero" | "mark";
  /** Base font size (px, or any CSS length such as a clamp()); every part of the logo scales from it. */
  size?: number | string;
  /** Hide it from assistive tech when the same name is given in text nearby (e.g. an h1). */
  decorative?: boolean;
  className?: string;
};

/**
 * The portfolio logo, drawn in text so it follows the active theme and color:
 * an italic serif "SH", a divider, then the Arabic and English names in Ruqaa
 * stacked beside it.
 */
export function Logo({ variant = "full", size = 14, decorative = false, className = "" }: Props) {
  const a11y = decorative
    ? ({ "aria-hidden": true } as const)
    : ({ role: "img", "aria-label": "Shahed Al Swiket, شهد آل سويكت" } as const);
  const monogram = (
    <span
      aria-hidden="true"
      className="font-display pr-[0.08em] text-[2.6em] font-black italic leading-none tracking-[-0.06em] text-ink"
    >
      SH
    </span>
  );

  if (variant === "mark") {
    return (
      <span role="img" aria-label="Shahed Al Swiket" className={`inline-flex ${className}`} style={{ fontSize: size }}>
        {monogram}
      </span>
    );
  }

  if (variant === "hero") {
    return (
      <span {...a11y} className={`inline-flex items-center gap-[0.8em] ${className}`} style={{ fontSize: size }}>
        <span
          aria-hidden="true"
          className="logo-in-mark font-display pr-[0.08em] text-[2.6em] font-black italic leading-none tracking-[-0.06em] text-accent"
        >
          SH
        </span>
        <span aria-hidden="true" className="logo-line h-[2.5em] w-px bg-accent" />
        <span aria-hidden="true" className="flex flex-col items-center">
          <span
            lang="ar"
            dir="rtl"
            className="logo-in logo-in-2 font-calligraphy text-[1.35em] font-bold leading-[1.35] text-accent"
          >
            شهد آل سويكت
          </span>
          <span className="logo-in logo-in-3 font-calligraphy text-[0.95em] font-bold leading-[1.2] text-ink">
            Shahed Al Swiket
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      {...a11y}
      className={`inline-flex items-center gap-[0.8em] text-left ${className}`}
      style={{ fontSize: size }}
    >
      {monogram}
      <span aria-hidden="true" className="h-[2.5em] w-px bg-accent" />
      <span aria-hidden="true" className="flex flex-col items-start">
        <span lang="ar" dir="rtl" className="font-calligraphy text-[1.35em] font-bold leading-[1.35] text-ink">
          شهد آل سويكت
        </span>
        <span className="font-calligraphy text-[0.95em] font-bold leading-[1.2] text-ink">Shahed Al Swiket</span>
      </span>
    </span>
  );
}
