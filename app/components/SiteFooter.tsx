export default function SiteFooter() {
  return (
    <footer className="bg-bone border-t border-cocoa/10">
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-5">
          <p className="font-display text-xl text-ink">
            Lucy Interior Design<span className="text-clay">.</span>
          </p>
        </div>
        <div className="md:col-span-4 font-body text-sm text-cocoa space-y-1">
          <p>
            <a
              href="tel:+447757506322"
              className="hover:text-clay transition-colors"
            >
              07757 506322
            </a>
          </p>
          <p>Rymond Rd</p>
          <p>Birmingham B34 6BS</p>
        </div>
        <div className="md:col-span-3 md:text-right font-body text-xs tracking-wide text-cocoa/70">
          <a
            href="https://dygiko.com"
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-clay transition-colors"
          >
            Designed by Dygiko ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
