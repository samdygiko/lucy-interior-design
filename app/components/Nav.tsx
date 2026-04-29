import Link from "next/link";

const links = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#studio", label: "Studio" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  return (
    <header className="w-full">
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-6 flex items-center justify-between">
        <Link
          href="/"
          aria-label="Lucy Interior Design — home"
          className="font-display text-base md:text-lg tracking-wide text-ink"
        >
          Lucy Interior Design<span className="text-clay">.</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 md:gap-8 text-[13px] md:text-sm font-body text-cocoa">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="hover:text-ink transition-colors duration-200"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
