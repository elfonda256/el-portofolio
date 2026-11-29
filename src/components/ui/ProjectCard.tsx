import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/types";
import { ProjectCover } from "./ProjectCover";
import { ArrowUpRight } from "./Icons";
import { SharedMedia } from "@/components/scene/PageTransition";

export function ProjectMedia({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  return project.image ? (
    <Image
      src={project.image}
      alt={project.imageAlt ?? project.title}
      fill
      sizes={sizes}
      priority={priority}
      style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
      className="object-cover"
    />
  ) : (
    <ProjectCover cover={project.cover} uid={project.slug} label={`Illustration for ${project.title}`} />
  );
}

const CARD_SIZES = "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw";

export function ProjectCard({ project }: { project: Project }) {
  if (project.placeholder) {
    return (
      <article className="flex h-full flex-col">
        <div className="media aspect-[16/10] border-dashed">
          <ProjectMedia project={project} sizes={CARD_SIZES} />
        </div>
        <div className="mt-5">
          <p className="eyebrow">{project.category}</p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-muted">{project.title}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{project.summary}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        transitionTypes={["enter-project"]}
        className="group flex h-full flex-col"
        aria-label={`Case study: ${project.title}`}
      >
        <SharedMedia
          slug={project.slug}
          className="media aspect-[16/10] transition-[border-color,box-shadow] duration-500 group-hover:border-line-strong group-hover:shadow-[var(--shadow-lift)]"
        >
          <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]">
            <ProjectMedia project={project} sizes={CARD_SIZES} />
          </div>
        </SharedMedia>

        <div className="mt-5 flex flex-1 flex-col">
          <p className="eyebrow">
            {project.category} <span className="text-line-strong">/</span> {project.year}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">{project.title}</h3>
          <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-ink-2">{project.summary}</p>
          {project.stack.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          )}
          <span className="link-arrow mt-5 !text-sm">
            Read case study <ArrowUpRight size={13} />
          </span>
        </div>
      </Link>
    </article>
  );
}
