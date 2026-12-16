/**
 * BRAND — personal monogram mark (NT)
 * ---------------------------------------------------------------------------
 * Clean geometric monogram for Nasrullah Tanim (tanim.tech).
 */

export const LOGO_VIEWBOX = '0 0 64 64';

const MONOGRAM_PATHS = (
  <text
    x="32"
    y="41"
    textAnchor="middle"
    fill="currentColor"
    fontFamily="var(--font-display), Georgia, serif"
    fontWeight="700"
    fontSize="26"
    letterSpacing="-0.04em"
  >
    NT
  </text>
);

export function LogoMark({
  size = 28,
  className,
  rounded = 8,
}: {
  size?: number;
  className?: string;
  /** Corner radius in units of the rendered size, as a ratio of 32. */
  rounded?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={LOGO_VIEWBOX}
      className={className}
      role="img"
      aria-label="Nasrullah Tanim"
    >
      <title>Nasrullah Tanim</title>
      <rect
        x="0"
        y="0"
        width="64"
        height="64"
        rx={(rounded / 32) * 64}
        fill="var(--color-brand)"
      />
      <g color="var(--color-paper-25)">{MONOGRAM_PATHS}</g>
    </svg>
  );
}

export function LogoGlyph({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={LOGO_VIEWBOX}
      className={className}
      role="img"
      aria-label="Nasrullah Tanim"
    >
      <title>Nasrullah Tanim</title>
      {MONOGRAM_PATHS}
    </svg>
  );
}

export default LogoMark;
