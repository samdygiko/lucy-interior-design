import Image from "next/image";

type Props = {
  id: string;
  index: string;
  name: string;
  year: string;
  scope: [string, string, string];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageOnRight?: boolean;
};

export default function ProjectSpread({
  id,
  index,
  name,
  year,
  scope,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  imageOnRight = false,
}: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-name`}
      className="bg-bone py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center ${
            imageOnRight ? "" : "md:[&>figure]:order-1 md:[&>div]:order-2"
          }`}
        >
          <figure
            className={`relative overflow-hidden ${
              imageOnRight ? "md:col-span-7" : "md:col-span-7"
            }`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={imageWidth}
              height={imageHeight}
              sizes="(max-width: 768px) 100vw, 58vw"
              className="w-full h-auto object-cover"
            />
          </figure>
          <div
            className={`md:col-span-4 md:col-start-9 ${
              imageOnRight ? "" : "md:col-start-1 md:row-start-1"
            }`}
          >
            <p className="font-body text-xs uppercase tracking-[0.2em] text-cocoa/70 mb-6">
              {index}
            </p>
            <h3
              id={`${id}-name`}
              className="font-display text-3xl md:text-4xl lg:text-5xl text-ink leading-[1.05] mb-6"
            >
              {name}
            </h3>
            <dl className="font-body text-sm text-cocoa space-y-2">
              <div className="flex gap-3">
                <dt className="text-cocoa/60 w-16 shrink-0">Year</dt>
                <dd>{year}</dd>
              </div>
              {scope.map((line, i) => (
                <div key={i} className="flex gap-3">
                  <dt className="text-cocoa/60 w-16 shrink-0">
                    {i === 0 ? "Scope" : ""}
                  </dt>
                  <dd>{line}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
