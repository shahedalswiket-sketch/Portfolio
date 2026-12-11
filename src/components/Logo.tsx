import Image from "next/image";

type Props = {
  /** Rendered width in px; height follows the mark's 710x580 ratio. */
  width: number;
  priority?: boolean;
  className?: string;
};

const RATIO = 580 / 710;

/**
 * Shows the supplied logo version that matches the active theme.
 * Both are in the markup; CSS hides the other one based on html[data-theme],
 * so the right logo appears on first paint and swaps instantly on toggle.
 */
export function Logo({ width, priority = false, className = "" }: Props) {
  const height = Math.round(width * RATIO);
  const alt = "Shahed Al Swiket logo";
  return (
    <span className={`inline-block ${className}`} style={{ width, height }}>
      <Image
        src="/brand/logo-for-dark.png"
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="theme-dark-only h-full w-full object-contain"
      />
      <Image
        src="/brand/logo-for-light.png"
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="theme-light-only h-full w-full object-contain"
      />
    </span>
  );
}
