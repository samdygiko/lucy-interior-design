import Image from "next/image";

type Tile = {
  a: { src: string; alt: string; w: number; h: number };
  b: { src: string; alt: string; w: number; h: number };
  delay: string;
  className: string;
};

const tiles: Tile[] = [
  {
    a: {
      src: "/images/unsplash/linen-drapery.jpg",
      alt: "Floor-length linen curtains catching morning light",
      w: 2000,
      h: 3000,
    },
    b: {
      src: "/images/unsplash/neutral-living-room.jpg",
      alt: "A neutral living room arranged around a low oak table",
      w: 2000,
      h: 2000,
    },
    delay: "0s",
    className:
      "md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto md:h-full",
  },
  {
    a: {
      src: "/images/unsplash/design-studio-workspace.jpg",
      alt: "A pared-back design studio desk with sample swatches",
      w: 2000,
      h: 1335,
    },
    b: {
      src: "/images/unsplash/minimal-interior.jpg",
      alt: "A minimal interior framed by tall plaster walls",
      w: 2000,
      h: 1055,
    },
    delay: "-7s",
    className: "md:col-span-7 aspect-[16/10]",
  },
  {
    a: {
      src: "/images/unsplash/birmingham-townhouse.jpg",
      alt: "A Birmingham townhouse interior with warm timber detailing",
      w: 2000,
      h: 1333,
    },
    b: {
      src: "/images/unsplash/antique-chandelier.jpg",
      alt: "An antique chandelier suspended above a soft-toned reception room",
      w: 2000,
      h: 2996,
    },
    delay: "-14s",
    className: "md:col-span-7 aspect-[16/10]",
  },
];

export default function KenBurnsGrid() {
  return (
    <section
      id="recent-rooms"
      aria-labelledby="recent-rooms-heading"
      className="bg-plaster py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <h2
            id="recent-rooms-heading"
            className="font-display text-3xl md:text-5xl text-ink leading-none"
          >
            Recent rooms
          </h2>
          <p className="font-body text-xs md:text-sm text-cocoa/70 tracking-wide">
            A slow drift through the studio archive
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-4 md:gap-6 md:h-[78vh]">
          {tiles.map((t, i) => (
            <figure
              key={i}
              className={`relative overflow-hidden bg-bone ken-tile ${t.className}`}
              style={{ animationDelay: t.delay }}
            >
              <Image
                src={t.a.src}
                alt={t.a.alt}
                width={t.a.w}
                height={t.a.h}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={i === 0}
                className="absolute inset-0 w-full h-full object-cover ken-photo ken-photo-a"
                style={{ animationDelay: t.delay }}
              />
              <Image
                src={t.b.src}
                alt={t.b.alt}
                width={t.b.w}
                height={t.b.h}
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover ken-photo ken-photo-b"
                style={{ animationDelay: t.delay }}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
