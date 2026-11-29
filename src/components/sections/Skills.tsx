import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Technical skills as balanced category cards instead of one badge cloud. */
export function Skills() {
  return (
    <section id="skills" data-scene="3" aria-labelledby="skills-title" className="section">
      <div className="container-x">
        <SectionHeading
          label="Skills"
          id="skills-title"
          title={
            <>
              The toolkit <span className="text-muted">behind the work.</span>
            </>
          }
          aside={<p>Grouped by discipline — from field protocols and edge AI to full-stack web.</p>}
        />

        {/* Masonry columns keep short and long groups visually balanced */}
        <div className="gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {skillGroups.map((g, i) => (
            <Reveal key={g.name} delay={(i % 3) * 60} className="break-inside-avoid">
              <div className="card p-5 md:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em]">{g.name}</h3>
                  <span className="font-mono text-xs text-muted">{g.items.length}</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
