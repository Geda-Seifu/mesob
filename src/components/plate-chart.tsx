/** Each part keeps its colour on every plate. */
const FILL: Record<string, string> = { Vegetables: "var(--leaf)", Protein: "var(--petal)", Staple: "var(--plate-staple)" };

/** A plate cut into shares, drawn from the top and clockwise. */
export function PlateChart({ parts, className }: { parts: { name: string; share: number }[]; className?: string }) {
  const at = (share: number) => {
    const a = (share / 100) * 2 * Math.PI - Math.PI / 2;
    return `${(100 * Math.cos(a)).toFixed(2)} ${(100 * Math.sin(a)).toFixed(2)}`;
  };
  return (
    <svg viewBox="-122 -122 244 244" className={className} role="img" aria-label={parts.map((p) => `${p.name} ${p.share}%`).join(", ")}>
      <circle r="119" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
      {parts.map((p, i) => {
        const start = parts.slice(0, i).reduce((n, x) => n + x.share, 0);
        return (
          <path key={p.name} d={`M0 0 L ${at(start)} A 100 100 0 ${p.share > 50 ? 1 : 0} 1 ${at(start + p.share)} Z`} fill={FILL[p.name]} stroke="var(--card)" strokeWidth="4" strokeLinejoin="round" />
        );
      })}
    </svg>
  );
}

export const plateColour = (name: string) => FILL[name];
