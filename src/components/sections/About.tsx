import Image from "next/image";
import { photos, profile } from "@/data/site";
import { coreSkills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

/**
 * Who I am in under a minute: a short lead, two paragraphs, what I'm strongest
 * at and where I'm heading. The full career story lives in Experience.
 */
export function About() {
  return (
    <section id="about" data-scene="1" aria-labelledby="about-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-4">About</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="about-title" className="h-section">
              Between the field <span className="text-muted">and the software.</span>
            </h2>
          </Reveal>

          <Reveal delay={120} className="mt-8 max-w-[38rem] space-y-5">
            <p className="text-lead">{profile.intro}</p>
            {profile.bio.map((p) => (
              <p key={p.slice(0, 24)} className="text-body">
                {p}
              </p>
            ))}
          </Reveal>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <Reveal>
              <h3 className="eyebrow mb-4">Strengths</h3>
              <ul className="space-y-2.5">
                {coreSkills.map((s) => (
                  <li key={s} className="flex gap-3 text-[0.9375rem] leading-snug text-ink">
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-3 shrink-0 bg-signal" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="eyebrow mb-4">Current focus</h3>
              <ul className="space-y-2.5">
                {profile.interests.map((s) => (
                  <li key={s} className="flex gap-3 text-[0.9375rem] leading-snug text-ink-2">
                    <span aria-hidden="true" className="mt-[0.55em] h-px w-3 shrink-0 bg-line-strong" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-5 lg:pt-10">
          <figure className="lg:sticky lg:top-28">
            <div className="media aspect-[4/5]">
              <Image
                src={photos.about.src}
                alt={photos.about.alt}
                fill
                sizes="(min-width:1024px) 34vw, 100vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted">{photos.about.caption}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
