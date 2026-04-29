const entries = [
  { num: "01", title: "A house in Hodge Hill", href: "#project-1" },
  { num: "02", title: "Soft media wall", href: "#project-2" },
  { num: "03", title: "A small kitchen, doubled", href: "#recent-rooms" },
  { num: "04", title: "Birmingham townhouse", href: "#recent-rooms" },
];

export default function IndexList() {
  return (
    <section
      id="work"
      aria-labelledby="index-heading"
      className="bg-bone"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-24 md:py-36">
        <h2
          id="index-heading"
          className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-10"
        >
          Index — selected work, 2024–2026
        </h2>
        <ul className="border-t border-cocoa/15">
          {entries.map((e) => (
            <li key={e.num} className="border-b border-cocoa/15">
              <a
                href={e.href}
                className="grid grid-cols-[3rem_1fr_auto] md:grid-cols-[5rem_1fr_auto] items-baseline gap-4 py-6 md:py-8 group"
              >
                <span className="font-body text-xs md:text-sm text-cocoa/60 tabular-nums">
                  {e.num}
                </span>
                <span className="font-display text-2xl md:text-4xl lg:text-5xl text-ink leading-none group-hover:text-clay transition-colors duration-300">
                  {e.title}
                </span>
                <span
                  aria-hidden="true"
                  className="font-body text-xs md:text-sm text-cocoa/60 group-hover:text-clay transition-colors duration-300"
                >
                  ↓
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
