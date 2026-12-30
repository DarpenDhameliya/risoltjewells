export default function Steps({ current }: { current: number }) {
  return (
    <ol className="flex justify-center gap-4 border-b border-ink/10 bg-sand py-8 font-serif text-lg sm:gap-10 sm:text-2xl">
      {["Cart", "Checkout", "Complete"].map((label, i) => (
        <li key={label} aria-current={i === current ? "step" : undefined} className={i === current ? "text-ink" : "text-ink/35"}>
          {i + 1}. {label}
        </li>
      ))}
    </ol>
  );
}
