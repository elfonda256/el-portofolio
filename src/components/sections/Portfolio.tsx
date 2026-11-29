import Link from "next/link";
import { featuredProjects, projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectMedia } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { SharedMedia } from "@/components/scene/PageTransition";

const DIVE = ["enter-project"];

/** A featured project as a product: what it is, my role, what it did, built with what. */
function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  const href = `/projects/${project.slug}`;
  return (
    <li className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <Link href={href} transitionTypes={DIVE} aria-label={`Case study: ${project.title}`} className="group block">
          <SharedMedia slug={project.slug} className="media aspect-[16/10] shadow-[var(--shadow-soft)] transition-[border-color,box-shadow] duration-500 group-hover:border-line-strong group-hover:shadow-[var(--shadow-lift)]">
            <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]">
              <ProjectMedia project={project} sizes="(min-width:1024px) 52vw, 100vw" />
            </div>
          </SharedMedia>
        </Link>
      </Reveal>

      <Reveal delay={80} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="eyebrow">
          {project.category} <span className="text-line-strong">/</span> {project.year}
        </p>
        <h3 className="h-card mt-3">
          <Link href={href} transitionTypes={DIVE} className="transition-colors duration-300 hover:text-ink-2">
            {project.title}
          </Link>
        </h3>
        <p className="text-body mt-4">{project.summary}</p>

        {project.role && (
          <p className="mt-5 text-sm leading-relaxed">
            <span className="text-muted">Role — </span>
            <span className="text-ink-2">{project.role}</span>
          </p>
        )}

        {project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 border-l border-line pl-4">
            {project.highlights.slice(0, 2).map((h) => (
              <li key={h} className="text-sm leading-relaxed text-ink-2">
                {h}
              </li>
            ))}
          </ul>
        )}

        {project.stack.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.slice(0, 6).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
            {project.stack.length > 6 && <li className="chip text-muted">+{project.stack.length - 6}</li>}
          </ul>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={href} transitionTypes={DIVE} className="btn btn-secondary btn-sm">
            Read case study <ArrowRight size={14} className="btn-icon-plain" />
          </Link>
          {project.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-arrow !text-sm text-ink-2">
              {l.label} <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </Reveal>
    </li>
  );
}

export function Portfolio() {
  const total = projects.filter((p) => !p.placeholder).length;
  return (
    <section id="portfolio" data-scene="2" aria-labelledby="portfolio-title" className="section">
      <div className="container-x">
        <SectionHeading
          label="Selected work"
          id="portfolio-title"
          title={
            <>
              From signal <span className="text-muted">to software.</span>
            </>
          }
          aside={
            <p>
              Applied AI, enterprise software, Industrial IoT and robotics — from LLM apps and irrigation telemetry to platforms
              running daily operations.
            </p>
          }
        />

        <ol className="space-y-20 md:space-y-28">
          {featuredProjects.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </ol>

        <Reveal className="mt-20 flex justify-center md:mt-24">
          <Link href="/projects" transitionTypes={DIVE} className="btn btn-secondary">
            View all {total} projects
            <ArrowRight size={16} className="btn-icon-plain" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
