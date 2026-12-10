import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { ALL_NEWS } from "@/lib/news";

export const metadata = {
  title: "All News — SMC Private Wealth",
  description:
    "Every media story from SMC Private Wealth: interviews, market views and milestones.",
};

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8] text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-500">
          <Link href="/" className="transition-colors hover:text-slate-900">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3.5 text-slate-300" />
          <Link href="/media" className="transition-colors hover:text-slate-900">
            Media
          </Link>
          <ChevronRight aria-hidden className="size-3.5 text-slate-300" />
          <span aria-current="page" className="font-medium text-slate-900">
            All News
          </span>
        </nav>

        <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
          SMC Private Wealth
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl">
          All News
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
          Every interview, market view and milestone — as published on
          smcprivatewealth.com.
        </p>

        <div className="mt-10 flex flex-col gap-4">
          {ALL_NEWS.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 rounded-2xl bg-white p-6 ring-1 ring-slate-900/5 transition-colors hover:bg-[#f5f5f4] sm:p-7"
            >
              <div>
                <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#8a6b28]">{item.category}</span>
                  <span aria-hidden="true" className="size-1 rounded-full bg-slate-300" />
                  <span className="text-slate-400">{item.outlet}</span>
                  <span aria-hidden="true" className="size-1 rounded-full bg-slate-300" />
                  <span className="text-slate-400">{item.date}</span>
                  <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
                    #{String(index + 1).padStart(2, "0")}
                  </span>
                </p>
                <h2 className="mt-3 text-lg font-bold leading-7 tracking-tight text-slate-900 decoration-[#082b4c] decoration-2 underline-offset-4 group-hover:underline">
                  {item.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                  {item.excerpt}
                </p>
              </div>
              <span className="mt-1 grid size-9 shrink-0 place-items-center text-slate-400 transition-colors group-hover:text-[#082b4c]">
                <ArrowUpRight aria-hidden className="size-6" strokeWidth={1.8} />
              </span>
            </a>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
