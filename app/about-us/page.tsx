import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "About Us — SMC Private Wealth",
  description:
    "Core values, leadership, history, community work and awards at SMC Private Wealth.",
};

const SECTIONS = [
  {
    title: "Core Values",
    href: "/about-us/core-values",
    text: "Trustworthy, integrity, relationships, innovation and passion — the principles behind every recommendation.",
  },
  {
    title: "Leadership",
    href: "/about-us/leadership",
    text: "A judicious mix of experience and youth guiding wealth strategy, vision and mission.",
  },
  {
    title: "History",
    href: "/about-us/history",
    text: "From a 1990 DSE membership to a diversified financial services group — milestones over the years.",
  },
  {
    title: "Giving Back",
    href: "/about-us/giving-back",
    text: "Sharing the blessings: a compassionate commitment to the community we serve.",
  },
  {
    title: "Awards",
    href: "/about-us/awards",
    text: "Recognition of entrepreneurship, leadership and one transaction, lifetime relationship.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="About Us"
        intro="SMC Private Wealth is a premium vertical of SMC Global Securities Ltd., bringing together a comprehensive knowledge base to design customized solutions. Dedicated Wealth Managers develop personalized strategies by carefully understanding each client's financial requirements and objectives — for HNIs, retail clients, corporates and institutions."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group rounded-2xl bg-[#f5f5f4] p-6 transition-colors hover:bg-[#efefec] sm:p-7"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  About Us
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-5 shrink-0 text-slate-400 transition-colors group-hover:text-[#063D52]"
                />
              </span>
              <span className="mt-3 block text-xl font-bold tracking-tight text-slate-900 underline-offset-4 group-hover:underline group-hover:decoration-[#063D52] group-hover:decoration-2">
                {s.title}
              </span>
              <span className="mt-2 block text-sm leading-6 text-slate-600">{s.text}</span>
            </Link>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
