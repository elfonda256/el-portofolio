import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { ProjectMedia } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/ui/Gallery";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/Icons";
import { SharedMedia } from "@/components/scene/PageTransition";



type Params = { slug: string };

const published = projects.filter((p) => !p.placeholder);

export function generateStaticParams(): Params[] {
  return published.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.gallery?.[0]?.src ?? project.image ?? site.ogImage],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.placeholder) notFound();

  const index = published.findIndex((p) => p.slug === project.slug);
  const next = published[(index + 1) % published.length];

  const facts = [
    { label: "Category", value: project.category },
    { label: "Year", value: project.year },
    project.role && { label: "Role", value: project.role },
    project.context && { label: "Context", value: project.context },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-32">
      <div className="container-x">
        {/* Above the fold: no scroll reveal, so it paints without waiting for JS */}
        <div>
          <Link href="/projects" transitionTypes={["leave-project"]} className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            All projects
          </Link>
        </div>

        {/* Title first, then the screenshot — the image is never covered by text */}
        <header className="mt-8 grid animate-fade gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">
              {project.category} <span className="text-line-strong">/</span> {project.year}
            </p>
            <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,1.5rem+3vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              {project.title}
            </h1>
            <p className="text-lead mt-5 max-w-3xl !text-ink-2">{project.summary}</p>
          </div>
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {project.links.map((l, i) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${i === 0 ? "btn-primary" : "btn-secondary"}`}>
                  {l.label} <ArrowUpRight size={15} className="btn-icon" />
                </a>
              ))}
            </div>
          )}
        </header>

        {/* The same image the visitor clicked morphs into this frame. */}
        <SharedMedia slug={project.slug} active className="media mt-10 aspect-[16/10] max-h-[44rem] w-full shadow-[var(--shadow-lift)] md:mt-12 lg:aspect-[16/9]">
          {project.hero ? (
            <Image
              src={project.hero.src}
              alt={project.hero.alt}
              fill
              priority
              sizes="(min-width:1216px) 1152px, 100vw"
              style={project.hero.position ? { objectPosition: project.hero.position } : undefined}
              className="object-cover"
            />
          ) : (
            <ProjectMedia project={project} sizes="(min-width:1216px) 1152px, 100vw" priority />
          )}
        </SharedMedia>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[17rem_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <dl className="divide-y divide-line border-y border-line">
                {facts.map((f) => (
                  <div key={f.label} className="py-3.5 text-[0.9375rem]">
                    <dt className="text-xs uppercase tracking-[0.06em] text-muted">{f.label}</dt>
                    <dd className="mt-1 text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            {project.stack.length > 0 && (
              <Reveal delay={60} className="mt-8">
                <h2 className="eyebrow mb-3">Stack &amp; tools</h2>
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </aside>

          <div className="max-w-[44rem]">
            <Reveal>
              <h2 className="eyebrow mb-5">Overview</h2>
              <div className="space-y-5">
                {project.overview.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-lead" : "text-body !text-[1.0625rem]"}>
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>

            {project.highlights.length > 0 && (
              <>
                <Reveal>
                  <h2 className="eyebrow mb-4 mt-14">What I did</h2>
                </Reveal>
                <ol className="divide-y divide-line border-y border-line">
                  {project.highlights.map((h, i) => (
                    <Reveal as="li" key={h} delay={i * 40} className="grid grid-cols-[2.25rem_1fr] gap-2 py-4 text-[1rem] leading-relaxed text-ink-2">
                      <span className="pt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <span>{h}</span>
                    </Reveal>
                  ))}
                </ol>
              </>
            )}
          </div>
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <section aria-labelledby="photos-title" className="mt-20 md:mt-28">
            <Reveal className="mb-8 flex items-end justify-between gap-6 border-b border-line pb-4">
              <h2 id="photos-title" className="text-xl font-semibold tracking-[-0.02em]">
                Screens &amp; photos
              </h2>
              <span className="text-sm text-muted">{project.gallery.length} images · select to enlarge</span>
            </Reveal>
            <Reveal>
              <Gallery photos={project.gallery} />
            </Reveal>
          </section>
        )}

        {/* Next project */}
        {next && next.slug !== project.slug && (
          <Reveal className="mt-20 md:mt-28">
            <Link
              href={`/projects/${next.slug}`}
              transitionTypes={["enter-project"]}
              className="card card-hover group flex flex-col gap-6 p-5 sm:flex-row sm:items-center md:p-6"
            >
              <div className="media aspect-[16/10] w-full sm:w-52">
                <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]">
                  <ProjectMedia project={next} sizes="208px" />
                </div>
              </div>
              <div className="flex-1">
                <p className="eyebrow">Next project</p>
                <p className="mt-2 text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">{next.title}</p>
                <p className="mt-1 text-ink-2">{next.category}</p>
              </div>
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:bg-ink group-hover:text-canvas">
                <ArrowRight size={18} />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </article>
  );
}
