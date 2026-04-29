const hours: { day: string; time: string }[] = [
  { day: "Monday", time: "9:00am – 5:30pm" },
  { day: "Tuesday", time: "9:00am – 5:30pm" },
  { day: "Wednesday", time: "9:00am – 5:30pm" },
  { day: "Thursday", time: "9:00am – 5:30pm" },
  { day: "Friday", time: "9:00am – 5:00pm" },
  { day: "Saturday", time: "9:30am – 1:00pm" },
  { day: "Sunday", time: "Closed" },
];

export default function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-bone border-t border-cocoa/10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-24 md:py-32">
        <h2
          id="visit-heading"
          className="font-display text-4xl md:text-6xl text-ink leading-none mb-14 md:mb-20"
        >
          Visit
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-4">
              Studio
            </p>
            <address className="not-italic font-display text-2xl md:text-3xl leading-tight text-ink mb-8">
              Rymond Rd
              <br />
              Birmingham B34 6BS
            </address>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-3">
              Telephone
            </p>
            <a
              href="tel:+447757506322"
              className="font-display text-2xl md:text-3xl text-clay hover:text-cocoa transition-colors duration-300"
            >
              07757 506322
            </a>
            <p className="font-body text-sm text-cocoa/80 mt-8 max-w-sm">
              By appointment — please call ahead.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-6">
              Hours
            </p>
            <dl className="font-body text-sm md:text-base">
              {hours.map((h) => (
                <div
                  key={h.day}
                  className="grid grid-cols-2 py-3 border-b border-cocoa/15 last:border-b-0"
                >
                  <dt className="text-cocoa">{h.day}</dt>
                  <dd
                    className={
                      h.time === "Closed"
                        ? "text-cocoa/50 tabular-nums"
                        : "text-ink tabular-nums"
                    }
                  >
                    {h.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
