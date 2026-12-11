import Image from "next/image";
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
    image: "/images/about/values/relationship.jpg",
  },
  {
    title: "Leadership",
    href: "/about-us/leadership",
    text: "A judicious mix of experience and youth guiding wealth strategy, vision and mission.",
    image: "/images/about/leadership/dk-aggarwal.jpg",
  },
  {
    title: "History",
    href: "/about-us/history",
    text: "From a 1990 DSE membership to a diversified financial services group — milestones over the years.",
    image: "/images/home-slider1.jpg",
  },
  {
    title: "Giving Back",
    href: "/about-us/giving-back",
    text: "Sharing the blessings: a compassionate commitment to the community we serve.",
    image: "/images/about/giving-back/blanket.jpg",
  },
  {
    title: "Awards",
    href: "/about-us/awards",
    text: "Recognition of entrepreneurship, leadership and one transaction, lifetime relationship.",
    image: "/images/about/awards/entrepreneurship.jpg",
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
        <div className="relative mb-10 overflow-hidden rounded-3xl">
          <span className="relative block aspect-[16/8] w-full sm:aspect-[21/8]">
            <Image
              src="/images/home-slider4.jpg"
              alt="SMC Private Wealth relationship manager with a client"
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </span>
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#082b4c]/70 via-[#082b4c]/10 to-transparent" />
          <span className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-8">
            <span className="block text-lg font-bold tracking-tight text-white sm:text-2xl">
              One transaction. Lifetime relationship.
            </span>
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group overflow-hidden rounded-2xl bg-[#f5f5f4] transition-colors hover:bg-[#efefec]"
            >
              <span className="relative block aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </span>
              <span className="block p-6">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    About Us
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:text-[#082b4c]"
                  />
                </span>
                <span className="mt-3 block text-xl font-bold tracking-tight text-slate-900 underline-offset-4 group-hover:underline group-hover:decoration-[#082b4c] group-hover:decoration-2">
                  {s.title}
                </span>
                <span className="mt-2 block text-sm leading-6 text-slate-600">{s.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
