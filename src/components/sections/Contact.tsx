import { contact, cv, profile, socials, whatsappHref } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Download, Mail, MapPin, WhatsApp, socialIcons } from "@/components/ui/Icons";
import { Availability } from "./Hero";

export function Contact() {
  const wa = whatsappHref();
  return (
    <section id="contact" data-scene="5" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden !bg-surface/75 p-7 backdrop-blur-md md:p-12 lg:p-16">
            {/* the finish line glows through — a faint warm light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_90_74/0.10),transparent)]"
            />
            <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <p className="eyebrow mb-4">Contact</p>
                <h2 id="contact-title" className="h-section max-w-xl">
                  Let&apos;s build something <span className="text-muted">that works.</span>
                </h2>
                <p className="text-body mt-6 max-w-lg !text-[1.0625rem]">
                  Have an operation that needs better software, a monitoring system to connect, or a role where industrial
                  and software engineering meet? I&apos;d like to hear about it.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${contact.email}`} className="btn btn-primary">
                    <Mail size={16} /> Email me
                    <ArrowUpRight size={15} className="btn-icon" />
                  </a>
                  {wa && (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      <WhatsApp size={16} /> WhatsApp
                    </a>
                  )}
                  {cv.href && (
                    <a href={cv.href} download className="btn btn-secondary">
                      <Download size={16} /> {cv.label}
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-6 lg:justify-self-end">
                <div>
                  <p className="eyebrow mb-2">Email</p>
                  <a href={`mailto:${contact.email}`} className="link-underline break-all text-lg font-medium tracking-[-0.01em]">
                    {contact.email}
                  </a>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {socials
                    .filter((s) => s.key !== "email")
                    .map((s) => {
                      const Icon = socialIcons[s.key];
                      return (
                        <li key={s.key}>
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                            <Icon size={15} /> {s.label}
                          </a>
                        </li>
                      );
                    })}
                </ul>
                <div className="space-y-1.5 text-sm text-ink-2">
                  <Availability />
                  <p className="flex items-center gap-2">
                    <MapPin size={14} className="text-muted" /> {profile.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
