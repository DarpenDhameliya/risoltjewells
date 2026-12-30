export default function Quantity({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex items-center border border-ink/20">
      <button type="button" className="px-3 py-2" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <span className="w-8 text-center text-sm" aria-live="polite">{value}</span>
      <button type="button" className="px-3 py-2" aria-label="Increase quantity" disabled={value >= 10} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
