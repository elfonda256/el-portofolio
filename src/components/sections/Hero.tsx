import { contact, cv, profile } from "@/data/site";
import { ArrowRight, Download, Mail, MapPin } from "@/components/ui/Icons";

/** Staggered letter-by-letter rise for the oversized name. */
function RevealWord({ word, baseDelay = 60 }: { word: string; baseDelay?: number }) {
  return (
    <span aria-hidden="true" className="inline-flex">
      {word.split("").map((ch, i) => (
        <span key={i} className="inline-block [clip-path:inset(-0.1em_-0.1em)]">
          <span className="inline-block animate-rise" style={{ animationDelay: `${baseDelay + i * 45}ms` }}>
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

function Availability({ className = "" }: { className?: string }) {
  if (!profile.availability.open) return null;
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-50 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-live" />
      </span>
      {profile.availability.label}
    </span>
  );
}

/**
 * Who, what, why — readable within a few seconds, over the 3D circuit.
 * The key numbers sit in the hero as proof, not further down the page.
 */
export function Hero() {
  const rest = profile.name.split(" ").slice(1).join(" ");
  return (
    <section
      id="home"
      data-scene="0"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end pb-12 pt-32 md:pb-16"
    >
      {/* Blend the circuit into the solid page below, and keep text legible over it */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(180deg,rgb(9_9_11/0.15)_0%,transparent_30%,rgb(9_9_11/0.55)_62%,var(--color-canvas)_100%)]"
      />

      <div className="container-x relative">
        <p className="flex animate-fade flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-2 [animation-delay:200ms]">
          <Availability />
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-muted" /> {profile.location}
          </span>
        </p>

        <h1 id="hero-title" className="mt-6">
          <span className="sr-only">
            {profile.name} — {profile.title}
          </span>
          <span className="title-xl block select-none text-[clamp(3.75rem,15vw,13rem)] text-ink [text-shadow:0_0_60px_rgb(0_0_0/0.6)]">
            <RevealWord word={profile.firstName.toUpperCase()} />
          </span>
          <span aria-hidden="true" className="title-xl title-thin mt-2 block animate-fade text-[clamp(1.05rem,2.6vw,2.25rem)] text-ink-2 [animation-delay:300ms]">
            {rest}
          </span>
        </h1>

        <div className="mt-10 grid animate-fade gap-8 [animation-delay:380ms] md:mt-12 lg:grid-cols-[minmax(0,40rem)_auto] lg:items-end lg:justify-between">
          <div>
            <p className="text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] font-semibold leading-snug tracking-[-0.025em]">{profile.title}</p>
            <p className="text-lead mt-3 !text-ink-2">{profile.headline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#portfolio" className="btn btn-primary">
              View work <ArrowRight size={16} className="btn-icon-plain" />
            </a>
            {cv.href && (
              <a href={cv.href} download className="btn btn-secondary">
                <Download size={16} /> {cv.label}
              </a>
            )}
            <a href={`mailto:${contact.email}`} className="btn btn-secondary hidden sm:inline-flex">
              <Mail size={16} /> Email me
            </a>
          </div>
        </div>

        {/* Proof points */}
        <dl className="mt-12 grid animate-fade gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line [animation-delay:480ms] sm:grid-cols-3 md:mt-14">
          {profile.stats.map((s) => (
            <div key={s.label} className="bg-canvas/85 px-5 py-5 backdrop-blur-sm md:px-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <p className="text-[1.75rem] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  {s.value}
                  {"unit" in s && <span className="ml-1 text-sm font-medium tracking-normal text-muted">{s.unit}</span>}
                </p>
                <p aria-hidden="true" className="mt-2.5 text-sm leading-snug text-muted">
                  {s.label}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export { Availability };
