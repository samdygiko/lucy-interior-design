export default function LetterFromLucy() {
  return (
    <section
      id="studio"
      aria-labelledby="letter-heading"
      className="bg-plaster py-24 md:py-36"
    >
      <div className="mx-auto max-w-3xl px-6 md:px-12 text-center">
        <h2
          id="letter-heading"
          className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-10"
        >
          A letter from Lucy
        </h2>
        <p className="font-body italic font-medium text-ink text-2xl md:text-[28px] lg:text-[32px] leading-[1.35]">
          I work room by room. A house in Hodge Hill, a kitchen in
          Erdington, a small flat off Bradford Street — each one an
          argument for living a little quieter, with better light. Come and
          sit on the sofa first. We&rsquo;ll work the rest out from there.
        </p>
        <p className="font-display text-lg md:text-xl text-clay mt-10">
          — Lucy
        </p>
      </div>
    </section>
  );
}
