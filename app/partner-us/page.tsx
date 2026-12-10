"use client";

import Link from "next/link";
import {
  Award,
  Boxes,
  ChevronDown,
  Cpu,
  GraduationCap,
  LineChart,
  Megaphone,
  RefreshCw,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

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
      <AboutShell
        title="Become an SMC Business Partner"
        eyebrow="Partner Us"
        intro="A promising growth opportunity — partner with one of India's most awarded financial services brands."
        crumbs={[{ label: "Home", href: "/" }, { label: "Partner Us" }]}
      >
        <div className="grid gap-4 lg:grid-cols-3">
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

          <section className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Become a Sub-Broker in 5 steps
            </h2>
            <ol className="mt-4 space-y-3">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[13px] font-bold text-[#082b4c] ring-1 ring-slate-200"
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium leading-6 text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/contact-us"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#8a6b28] px-6 py-2 text-[13px] font-semibold text-white transition hover:bg-[#6f5620]"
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
          {BENEFITS.map((b) => (
            <article key={b.title} className="rounded-2xl bg-[#f5f5f4] p-6">
              <span className="grid size-11 place-items-center rounded-full bg-[#faf3e3] text-[#8a6b28]">
                <b.icon aria-hidden className="size-5" strokeWidth={1.6} />
              </span>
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
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
