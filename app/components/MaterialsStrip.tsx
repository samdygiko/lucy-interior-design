const swatches: { label: string; color: string; ink?: string }[] = [
  { label: "Linen", color: "#E8E0D2" },
  { label: "Lime plaster", color: "#F2EDE5" },
  { label: "Oak", color: "#B68A60" },
  { label: "Brushed brass", color: "#A8884E" },
  { label: "Terracotta", color: "#B45A3C", ink: "var(--bone)" },
  { label: "Sage", color: "#7E8A77", ink: "var(--bone)" },
];

export default function MaterialsStrip() {
  return (
    <section
      id="process"
      aria-labelledby="materials-heading"
      className="bg-bone border-t border-cocoa/10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <h2
          id="materials-heading"
          className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-10"
        >
          Materials we keep returning to
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-6 gap-4 md:gap-6">
          {swatches.map((s) => (
            <li key={s.label} className="flex flex-col gap-3">
              <div
                aria-hidden="true"
                className="aspect-square w-full"
                style={{ background: s.color }}
              />
              <span
                className="font-body text-sm text-cocoa"
                style={s.ink ? { color: undefined } : undefined}
              >
                {s.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
