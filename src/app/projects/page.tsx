import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "All projects by Elfano Sultan Syahbana — Industrial IoT telemetry, enterprise software, corporate websites, robotics and applied AI.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const categories = Array.from(new Set(projects.filter((p) => !p.placeholder).map((p) => p.category)));

  return (
    <section className="container-x pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="animate-fade">
        <p className="eyebrow">{projects.filter((p) => !p.placeholder).length} projects</p>
      </div>
      <div className="animate-fade">
        <h1 className="mt-4 text-[clamp(2.5rem,1.6rem+3.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          All projects<span className="text-muted">.</span>
        </h1>
      </div>
      <div className="animate-fade">
        <p className="text-lead mt-5 max-w-2xl !text-ink-2">
          Industrial IoT telemetry, enterprise software, corporate websites, robotics and applied AI.
        </p>
      </div>
      <div className="animate-fade">
        <ul aria-label="Categories" className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c} className="chip">
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 90}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
