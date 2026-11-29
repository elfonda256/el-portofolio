"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/data/site";
import { ArrowUpRight, Close, Menu } from "@/components/ui/Icons";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Elevate the bar once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navigation.map((n) => n.href.split("#")[1]);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
        else if (window.scrollY < window.innerHeight * 0.5) setActive("");
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Close menu on route change / Escape; lock page scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Leaving a project page plays the reverse "dimension jump".
  const back = pathname === "/" ? undefined : ["leave-project"];

  const isActive = (href: string) =>
    pathname === "/" ? active === `#${href.split("#")[1]}` : href === "/#portfolio" && pathname.startsWith("/projects");

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5"
    >
      <nav
        aria-label="Main"
        className={`pointer-events-auto mx-auto flex max-w-[64rem] items-center justify-between rounded-full border py-1.5 pl-5 pr-1.5 transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out)] ${
          scrolled || open
            ? "border-line bg-canvas/80 shadow-[var(--shadow-soft)] backdrop-blur-xl"
            : "border-transparent bg-canvas/40 backdrop-blur-md"
        }`}
      >
        <Link href="/" transitionTypes={back} className="text-[1.0625rem] font-semibold tracking-[-0.03em]" aria-label={`${profile.name} — home`}>
          {profile.brand}
        </Link>

        <ul className="hidden items-center gap-0.5 md:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                transitionTypes={back}
                href={item.href}
                aria-current={isActive(item.href) ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                  isActive(item.href) ? "bg-surface-2 text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/#contact" transitionTypes={back} className="btn btn-primary btn-sm hidden sm:inline-flex">
            Contact
            <ArrowUpRight size={14} className="btn-icon" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-line-strong bg-surface text-ink md:hidden"
          >
            {open ? <Close size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`pointer-events-auto mx-auto mt-2 max-w-[64rem] overflow-hidden rounded-[var(--radius-lg)] border border-line bg-surface shadow-[var(--shadow-lift)] transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out)] md:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-3">
          {navigation.map((item, i) => (
            <li key={item.href}>
              <Link
                transitionTypes={back}
                href={item.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                aria-current={isActive(item.href) ? "true" : undefined}
                className="flex items-baseline justify-between rounded-xl px-4 py-3 text-xl font-medium tracking-[-0.02em] hover:bg-surface-2"
              >
                {item.label}
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-line p-3">
          <Link
                transitionTypes={back}
            href="/#contact"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="btn btn-primary w-full"
          >
            Contact <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
