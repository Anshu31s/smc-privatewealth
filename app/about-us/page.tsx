import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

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
      <main className="w-full pb-20">
        {/* Banner */}
        <section className="relative overflow-hidden">
          <span className="relative block aspect-[4/3] w-full sm:aspect-[21/8] sm:max-h-[520px] sm:min-h-[360px]">
            <Image
              src="/images/home-slider4.jpg"
              alt="SMC Private Wealth relationship manager with a client"
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#082b4c]/85 via-[#082b4c]/25 to-[#082b4c]/10"
          />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto w-full max-w-[1440px] px-6 pb-6 sm:px-10 sm:pb-8">
              <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
                About Us
              </h1>
              <p className="mt-3 max-w-2xl text-[14px] leading-6 text-white/85 sm:text-[15px] sm:leading-7">
                Our consultants understand the importance of maintaining long-lasting
                business relationships with clients — to deliver specific investment
                solutions for long-term success.
              </p>
              <nav
                aria-label="Breadcrumb"
                className="mt-4 flex items-center gap-1.5 text-[13px] text-white/70"
              >
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
                <ChevronRight aria-hidden className="size-3.5 text-white/40" />
                <span aria-current="page" className="font-medium text-white">
                  About Us
                </span>
              </nav>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">

        {/* Founder */}
        <section className="mt-12 grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
          <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f5f5f4] sm:aspect-[4/4]">
            <Image
              src="/images/about/leadership/dk-aggarwal.jpg"
              alt="Dr. D.K Aggarwal"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
              The Founder
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Dr. D.K Aggarwal
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
              Associated with SMC since its inception as a promoter, Dr. Aggarwal has
              led SMC into a multi-dimensional company — a fellow member of ICAI and
              National President of PHDCCI, with 28+ years across equity, derivatives,
              commodity, debt, forex, real estate, fund management and risk management.
            </p>
            <Link
              href="/about-us/leadership"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#082b4c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e3a63]"
            >
              Meet the leadership
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        {/* Sections */}
        <section className="mt-14">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Discover more
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
