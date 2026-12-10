import Link from "next/link";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";
import { SERVICE_DETAILS, getServiceDetail } from "@/lib/services";

export function generateStaticParams() {
  return SERVICE_DETAILS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  return {
    title: service ? `${service.title} — SMC Private Wealth` : "Service — SMC Private Wealth",
    description: service?.intro.join(" ").slice(0, 160),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceDetail(slug);
  if (!service) notFound();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title={service.title}
        eyebrow={service.category}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/#services" },
          { label: service.title },
        ]}
      >
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
          <article className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-8">
            {service.intro.map((para) => (
              <p key={para.slice(0, 48)} className="mb-4 text-[15px] leading-7 text-slate-700 last:mb-0">
                {para}
              </p>
            ))}
            {service.points.length > 0 ? (
              <ul className="mt-5 space-y-3">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-7 text-slate-700">
                    <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#8a6b28]" />
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}
            {(service.sections ?? []).map((section, i) => (
              <section key={section.heading ?? `sec-${i}`} className="mt-8 first:mt-5">
                {section.heading ? (
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    {section.heading}
                  </h2>
                ) : null}
                {(section.paragraphs ?? []).map((para) => (
                  <p key={para.slice(0, 48)} className="mb-4 text-[15px] leading-7 text-slate-700 last:mb-0">
                    {para}
                  </p>
                ))}
                {(section.bullets ?? []).length > 0 ? (
                  <ul className="mt-4 space-y-2.5">
                    {(section.bullets ?? []).map((bullet) => (
                      <li key={bullet.slice(0, 64)} className="flex gap-3 text-[15px] leading-7 text-slate-700">
                        <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#8a6b28]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
          <aside className="flex h-fit flex-col rounded-2xl bg-[#082b4c] p-6 text-white sm:p-7 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold tracking-tight">Interested in {service.title}?</h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Talk to our team for a solution tailored to your goals and risk profile.
            </p>
            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#e8c96a] px-5 py-2.5 text-sm font-semibold text-[#082b4c] transition hover:bg-[#d9b655]"
            >
              Get in touch <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href="tel:+911140815200"
              className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              <Phone aria-hidden className="size-4" /> +91-11-40815200
            </a>
          </aside>
        </div>

        <nav aria-label="Breadcrumb" className="mt-10 flex items-center gap-1.5 text-sm text-slate-500">
          <Link href="/" className="transition-colors hover:text-slate-900">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3.5 text-slate-300" />
          <Link href="/#services" className="transition-colors hover:text-slate-900">
            All services
          </Link>
        </nav>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
