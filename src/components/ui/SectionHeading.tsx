import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  /** Small label above the title, e.g. "Selected work". */
  label: string;
  title: React.ReactNode;
  /** Optional supporting sentence shown beside (desktop) or below (mobile) the title. */
  aside?: React.ReactNode;
  id?: string;
}

/** Section header: a quiet mono label over a sans-serif title. */
export function SectionHeading({ label, title, aside, id }: SectionHeadingProps) {
  return (
    <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end md:gap-12">
      <div>
        <Reveal>
          <p className="eyebrow mb-4">{label}</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id={id} className="h-section max-w-3xl">
            {title}
          </h2>
        </Reveal>
      </div>
      {aside && (
        <Reveal delay={120} className="text-body md:pb-1.5">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
