/** The meskel flower: six petals, one for each food group in Ethiopia's guidelines. */
export function Flower({ filled, className, label, count }: { filled: boolean[]; className?: string; label?: string; count?: number }) {
  return (
    <svg viewBox="-150 -150 300 300" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {filled.map((on, i) => (
        <path
          key={i}
          className="petal"
          transform={`rotate(${i * 60})`}
          d="M0 -30 C 44 -54 54 -110 14 -141 Q 0 -149 -14 -141 C -54 -110 -44 -54 0 -30 Z"
          fill={on ? "var(--petal)" : "var(--raised)"}
          stroke={on ? "none" : "color-mix(in srgb, var(--ink) 22%, transparent)"}
          strokeWidth={3}
        />
      ))}
      <circle r="31" fill="var(--leaf)" />
      {count !== undefined && (
        <text textAnchor="middle" y="11" fontSize="32" fontWeight="500" fill="var(--on-leaf)">{count}</text>
      )}
    </svg>
  );
}
