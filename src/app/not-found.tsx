import Link from "next/link";
import { ArrowLeft } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-28">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-[clamp(2.5rem,1.6rem+3.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
        Lost signal<span className="text-muted">.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-10">
        <ArrowLeft size={16} /> Back home
      </Link>
    </section>
  );
}
