import Image from "next/image";
import { photos } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

/** Wide photo band — real moments from the field. */
export function FieldBand() {
  const [main, side] = photos.band;
  return (
    <section data-scene="1" aria-label="Photos from the field" className="container-x pb-4">
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        {[
          { p: main, sizes: "(min-width:1024px) 60vw, 100vw", pos: "object-[60%_50%]", aspect: "aspect-[4/3] lg:aspect-[16/11]" },
          { p: side, sizes: "(min-width:1024px) 38vw, 100vw", pos: "object-[50%_45%]", aspect: "aspect-[4/3] lg:aspect-auto lg:flex-1" },
        ].map(({ p, sizes, pos, aspect }, i) => (
          <Reveal key={p.src} delay={i * 100} className="h-full">
            <figure className="flex h-full flex-col">
              <div className={`media group ${aspect}`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={sizes}
                  className={`object-cover ${pos} transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]`}
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
                <span className="text-ink-2">{p.caption}</span>
                <span className="text-muted">{p.context}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
