import type { TimelineItem } from "@/data/types";
import { education, experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/ui/Gallery";

/** How many bullet points show before "Show more" — keeps each entry scannable. */
const VISIBLE_POINTS = 3;

function Points({ points }: { points: string[] }) {
  const shown = points.slice(0, VISIBLE_POINTS);
  const more = points.slice(VISIBLE_POINTS);
  const item = (pt: string) => (
    <li key={pt} className="relative pl-4 text-[0.9375rem] leading-relaxed text-ink-2 before:absolute before:left-0 before:top-[0.72em] before:size-1 before:rounded-full before:bg-muted">
      {pt}
    </li>
  );
  return (
    <div className="mt-4 max-w-2xl">
      <ul className="space-y-2">{shown.map(item)}</ul>
      {more.length > 0 && (
        <details className="group mt-2">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded text-sm font-medium text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {more.length} more</span>
            <span className="hidden group-open:inline">Show less</span>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 transition-transform duration-300 group-open:rotate-180">
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <ul className="mt-2 space-y-2">{more.map(item)}</ul>
        </details>
      )}
    </div>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <Reveal as="li" key={item.title + item.organization} className="grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-10 md:py-10">
          <div>
            <p className="font-mono text-[0.8125rem] uppercase tracking-[0.04em] text-muted">{item.period}</p>
            {item.location && <p className="mt-1 hidden text-sm text-muted md:block">{item.location}</p>}
          </div>

          <div>
            <h4 className="text-xl font-semibold leading-snug tracking-[-0.02em]">{item.title}</h4>
            <p className="mt-1 text-[0.9375rem] text-ink">
              {item.organization}
              {item.context && <span className="text-muted"> · {item.context}</span>}
            </p>
            {item.location && <p className="mt-0.5 text-sm text-muted md:hidden">{item.location}</p>}
            {item.description && <p className="text-body mt-4 max-w-2xl">{item.description}</p>}
            {item.points.length > 0 && <Points points={item.points} />}
            {item.tags && (
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {item.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}
            {item.photos && item.photos.length > 0 && <Gallery photos={item.photos} variant="thumbs" className="mt-6" />}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function Journey() {
  return (
    <section id="experience" data-scene="4" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading
          label="Experience"
          id="experience-title"
          title={
            <>
              The path <span className="text-muted">so far.</span>
            </>
          }
          aside={<p>From Toyota R&amp;D and a national irrigation project to software that runs businesses today.</p>}
        />

        <div className="space-y-16 md:space-y-20">
          <div>
            <h3 className="eyebrow mb-2">Work</h3>
            <Timeline items={experience} />
          </div>
          <div>
            <h3 className="eyebrow mb-2">Education &amp; achievements</h3>
            <Timeline items={education} />
          </div>
        </div>
      </div>
    </section>
  );
}
