"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Boxes,
  ChevronDown,
  ChevronRight,
  Cpu,
  GraduationCap,
  LineChart,
  Megaphone,
  RefreshCw,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";

const REASONS = [
  "Wide range of financial products and services",
  "Dedicated trading and research desk",
  "Advanced charts on trading platforms with built-in historical data",
  "Auto Trender & Algo Trader — specialized technical tools",
  "Online trading on smartphones and tablets",
  "Competitive brokerage rates",
  "Award-winning and reputed brand",
];

const STEPS = [
  "Drop the enquiry",
  "Receive the call from our help desk",
  "Provide all documents as per the checklist",
  "Submit the cheque along with the registration amount",
  "Your code is generated",
];

const DOCUMENTS = [
  "PAN Card",
  "Aadhaar Card",
  "Educational proof (minimum intermediate)",
  "Residential address proof",
  "Office address proof (electricity bill, phone bill — BSNL/MTNL, or bank statement)",
  "Four photographs",
  "CA reference letter",
  "Name affidavit on Rs. 10 stamp paper (in case of any name mismatch)",
];

const FAQS = [
  {
    q: "What products and services are offered through Business Partners/Associates?",
    a: "SMC facilitates trading across all major segments — equity, derivatives, commodities, interest-rate derivatives and currency futures — on a robust, user-friendly platform. Plus online trading, depository, IPO, mutual funds, insurance broking, institutional broking, margin funding, NRI services, clearing, investment banking, PMS, wealth advisory and research.",
  },
  {
    q: "What is the earning potential as a Business Partner/Associate?",
    a: "Our association is structured so you maximize your earning potential from day one.",
  },
  {
    q: "Does a Sub-Broker have to be registered with SEBI, NSE & BSE?",
    a: "Yes — to become an authorized Sub-Broker, registration with the respective stock exchanges and SEBI is necessary.",
  },
  {
    q: "What are the eligibility criteria?",
    a: "An individual, company or partnership firm with a good track record in financial services (or a strong social circle and client base), ideally 1–2 years selling financial products, with capacity to invest Rs. 3–5 lakh initially and continuously in infrastructure and people.",
  },
  {
    q: "What infrastructure is required?",
    a: "Minimum 250–500 sq. ft. of office space in a prime location, a telephone line with voice logger, and workstations with VSAT/broadband connectivity for trading terminals and back office.",
  },
  {
    q: "How can I represent myself as a Business Partner/Associate?",
    a: "As a Sub-Broker of SMC — through glow sign boards, letterheads, visiting cards, brochures, posters, standees, canopies and other marketing collateral.",
  },
  {
    q: "Do I get access to SMC research and analysts?",
    a: "Yes — complete access to all research reports, plus direct interaction with the research team via conference calls, chats and seminars, intraday SMS, emails and the weekly 'Wise Money' magazine.",
  },
  {
    q: "What marketing support will I receive?",
    a: "TV, newspapers, website, marketing collateral, seminars and events, outdoor signage, posters, standees, canopies, newsletters and product emailers.",
  },
  {
    q: "Will my employees receive product training?",
    a: "Yes — training on all product offerings with consistent assistance across the product line.",
  },
  {
    q: "I have never been a Sub-Broker. Does that affect eligibility?",
    a: "No — we look at your ability, experience in financial markets and reputation, along with a good client base and track record.",
  },
  {
    q: "How do I analyse my clients' performance?",
    a: "SMC provides a dedicated website section with data and reports to help you analyse and make effective decisions.",
  },
];

const BENEFITS = [
  { icon: GraduationCap, title: "Regular Training Programs", text: "Training on client acquisition, RMS, back office, trading, research software and products." },
  { icon: Boxes, title: "Multiple Product Offerings", text: "Wide range to diversify income, lead management, joint conversion activities & attractive commissions." },
  { icon: Award, title: "Award-Winning Brand", text: "Two decades of sub-broking success with awards from NSE, BSE, MCX, NSDL, D&B, Assocham and more." },
  { icon: RefreshCw, title: "Dedicated Re-activation Desk", text: "Reach dormant clients in a refined way — saving time, money and effort." },
  { icon: Megaphone, title: "World-Class Marketing", text: "Newspapers, websites, brochures, posters, signage, canopies, emailers and more." },
  { icon: Cpu, title: "Technology Support", text: "Best-in-class support across trading software and back-office platforms." },
  { icon: Users, title: "Investor Awareness Seminars", text: "Conduct seminars in your local area and grow your business with SMC." },
  { icon: LineChart, title: "Research Support", text: "A skilled research team and a basket of research products to help you win with clients." },
];

export default function PartnerUsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main className="w-full pb-20">
        {/* Banner */}
        <section className="relative overflow-hidden">
          <span className="relative block aspect-[4/3] w-full sm:aspect-[21/8] sm:max-h-[520px] sm:min-h-[360px]">
            <Image
              src="/images/home-slider1.jpg"
              alt="Growing investments with SMC"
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
                Partner Us
              </h1>
              <p className="mt-3 max-w-2xl text-[14px] leading-6 text-white/85 sm:text-[15px] sm:leading-7">
                A promising growth opportunity — partner with one of India&apos;s most
                awarded financial services brands.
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
                  Partner Us
                </span>
              </nav>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1440px] px-6 pt-10 sm:px-10 sm:pt-12">
        <section className="relative overflow-hidden rounded-3xl bg-[#082b4c] p-5 text-white sm:p-10 lg:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#8a6b28]/30 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 size-80 bg-white/[0.06] blur-3xl rounded-full" />
          <div className="relative">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#e8c96a] sm:text-[11px] sm:tracking-[0.22em]">
              A promising growth opportunity
            </p>
            <h2 className="mt-3 max-w-xl text-[22px] font-bold leading-snug tracking-tight sm:text-3xl sm:leading-tight">
              Grow your business on a brand India already trusts.
            </h2>
            <dl className="mt-6 grid max-w-lg grid-cols-3 gap-2.5 sm:mt-7 sm:gap-4">
              {[
                { value: "33+", label: "Years of trust" },
                { value: "440+", label: "Cities covered" },
                { value: "2,400+", label: "Partner network" },
              ].map((s) => (
                <div key={s.label} className="min-w-0 rounded-2xl border border-white/15 bg-white/[0.07] px-2 py-3 text-center backdrop-blur-sm sm:px-3 sm:py-4">
                  <dd className="truncate text-xl font-bold tabular-nums tracking-tight text-white sm:text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-[9px] font-semibold uppercase leading-[1.5] tracking-[0.08em] text-white/60 sm:text-[10px] sm:tracking-[0.1em] sm:leading-4">{s.label}</dt>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                href="/contact-us"
                className="inline-flex w-full items-center justify-center rounded-full bg-[#e8c96a] px-6 py-2.5 text-sm font-bold text-[#082b4c] transition hover:bg-[#f3d68a] sm:w-auto"
              >
                Drop an enquiry
              </Link>
              <a
                href="tel:+911140815200"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 sm:w-auto"
              >
                +91-11-40815200
              </a>
            </div>
          </div>
        </section>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <section className="rounded-2xl bg-[#082b4c] p-6 text-white sm:p-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e8c96a]">
              Why SMC?
            </h2>
            <ul className="mt-4 space-y-2.5">
              {REASONS.map((r) => (
                <li key={r} className="flex gap-2.5 text-sm leading-6 text-white/85">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#e8c96a]" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7 lg:col-span-1">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Become a Sub-Broker in 5 steps
            </h2>
            <ol className="relative mt-5 space-y-0">
              {STEPS.map((s, i) => (
                <li key={s} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < STEPS.length - 1 ? (
                    <span aria-hidden="true" className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-slate-300" />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="z-10 grid size-8 shrink-0 place-items-center rounded-full bg-[#082b4c] text-[13px] font-bold text-white ring-4 ring-[#f5f5f4]"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm font-medium leading-6 text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/contact-us"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#8a6b28] px-6 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#6f5620]"
            >
              Drop an enquiry
            </Link>
          </section>

          <section className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Documents required (individual)
            </h2>
            <ul className="mt-4 space-y-2">
              {DOCUMENTS.map((d) => (
                <li key={d} className="flex gap-2.5 text-sm leading-6 text-slate-600">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#8a6b28]" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Note: documents should be attested by a Notary or CA.
            </p>
          </section>
        </div>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-slate-900">
          Benefits of being an SMC Sub-Broker
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <article key={b.title} className="group rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_2px_12px_-6px_rgba(8,43,76,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(8,43,76,0.25)]">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-[#082b4c] text-[#e8c96a] transition group-hover:bg-[#8a6b28] group-hover:text-white">
                  <b.icon aria-hidden className="size-5" strokeWidth={1.6} />
                </span>
                <span aria-hidden="true" className="text-[11px] font-bold tabular-nums text-slate-200 transition group-hover:text-[#e8c96a]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 text-[15px] font-bold leading-6 text-slate-900">{b.title}</h3>
              <p className="mt-1.5 text-[13px] leading-6 text-slate-600">{b.text}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-slate-900">FAQs</h2>
        <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-6">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>

        <section className="relative mt-12 overflow-hidden rounded-3xl bg-[#082b4c] p-8 text-center text-white sm:p-12">
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-[#8a6b28]/30 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to grow with SMC?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/70">
              Drop an enquiry and our help desk will call you back with the next steps.
            </p>
            <Link
              href="/contact-us"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#e8c96a] px-8 py-3 text-sm font-bold text-[#082b4c] transition hover:bg-[#f3d68a]"
            >
              Become a Partner
            </Link>
          </div>
        </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
