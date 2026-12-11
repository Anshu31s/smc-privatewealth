import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";
import { SERVICE_GROUPS } from "@/lib/services";

export const metadata = {
  title: "Services — SMC Private Wealth",
  description:
    "In-house, diversified and specialized investment solutions at SMC Private Wealth.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Our Services"
        eyebrow="What we offer"
        intro="In-house expertise, third-party offerings and specialized advisory — pick a service to see details, or talk to our team for a tailored solution."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <div className="flex flex-col gap-12">
          {SERVICE_GROUPS.map((group) => (
            <section key={group.title}>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {group.title}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.entries.map((entry) => (
                  <Link
                    key={entry.title}
                    href={entry.href}
                    {...(entry.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex flex-col rounded-2xl bg-[#f5f5f4] p-6 transition-colors hover:bg-[#efefec]"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a6b28]">
                        {entry.category}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 shrink-0 text-slate-300 transition group-hover:translate-x-px group-hover:text-[#082b4c]"
                      />
                    </span>
                    <span className="mt-3 block text-[17px] font-bold leading-7 tracking-tight text-slate-900">
                      {entry.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-6 text-slate-600">
                      {entry.brief}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
