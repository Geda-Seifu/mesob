export function NumberField({ label, value, onChange, min, max, step = 1 }: { label: string; value: string; onChange: (v: string) => void; min: number; max: number; step?: number }) {
  const n = Number(value);
  const bad = value !== "" && (!Number.isFinite(n) || n < min || n > max);
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{label}</span>
      <input type="number" inputMode="decimal" className="field-input" value={value} min={min} max={max} step={step} aria-invalid={bad} onChange={(e) => onChange(e.target.value)} />
      {bad && <span className="mt-1 block text-sm text-bad">Enter a number from {min} to {max}.</span>}
    </label>
  );
}

/** The number typed, or null when it is missing or out of range. */
export const valid = (v: string, min: number, max: number) => {
  const n = Number(v);
  return v !== "" && Number.isFinite(n) && n >= min && n <= max ? n : null;
};

export const round = (n: number, to = 10) => (Math.round(n / to) * to).toLocaleString("en");
