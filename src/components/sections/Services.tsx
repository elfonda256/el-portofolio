import Image from "next/image";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { ArrowUpRight } from "@/components/ui/Icons";

export function Services() {
  return (
    <section id="services" data-scene="3" aria-labelledby="services-title" className="section">
      <div className="container-x">
        <SectionHeading
          label="Services"
          id="services-title"
          title={
            <>
              What I can <span className="text-muted">build for you.</span>
            </>
          }
          aside={<p>The same work behind the projects above, offered to teams and businesses that need it.</p>}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="h-full">
              <article className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
                  {s.image ? (
                    <Image
                      src={s.image}
                      alt={s.imageAlt ?? s.title}
                      fill
                      sizes="(min-width:768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ProjectCover cover={s.cover} uid={`svc-${i}`} label={`Illustration for ${s.title}`} />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <p className="text-body mt-2 !text-[0.9375rem]">{s.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-ink-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2.5">
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0 text-muted">
                          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    {s.link ? (
                      <a href={s.link.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
                        {s.link.label} <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <a href="#contact" className="link-arrow">
                        Discuss a project <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
