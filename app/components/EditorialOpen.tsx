import Image from "next/image";

export default function EditorialOpen() {
  return (
    <section
      aria-labelledby="open-headline"
      className="grid grid-cols-1 md:grid-cols-2 min-h-[88vh] md:min-h-screen"
    >
      <div className="order-2 md:order-1 flex items-center px-6 md:px-12 lg:px-20 py-16 md:py-0 bg-bone">
        <h1
          id="open-headline"
          className="font-display text-ink leading-[1.05] text-[44px] sm:text-6xl md:text-[68px] lg:text-[84px] xl:text-[96px] tracking-tight"
        >
          Interiors that hold the light.
        </h1>
      </div>
      <div className="order-1 md:order-2 relative aspect-[3/4] md:aspect-auto md:min-h-screen overflow-hidden">
        <Image
          src="/images/unsplash/antique-chandelier.jpg"
          alt="A chandelier-lit residential living room with soft warm light pooling on plaster walls"
          width={2000}
          height={2996}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
