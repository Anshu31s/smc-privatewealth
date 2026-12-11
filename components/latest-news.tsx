"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ALL_NEWS } from "@/lib/news";

const NEWS = ALL_NEWS.slice(0, 3);

export function LatestNews() {
  return (
    <section aria-labelledby="latest-news-heading" className="bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
              SMC Private Wealth
            </p>
            <h2
              id="latest-news-heading"
              className="mt-3 text-3xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-4xl"
            >
              Latest News
            </h2>
          </div>
          <a
            href="/media?tab=coverage"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-[13px] font-semibold text-slate-900 transition hover:border-[#082b4c] hover:bg-[#082b4c] hover:text-white"
          >
            View All News
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {NEWS.map((item, i) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl bg-[#f5f5f4] transition-colors hover:bg-[#efefec]"
            >
              <span className="relative block aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#082b4c]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                  <span className="text-[#8a6b28]">{item.category}</span>
                  <span aria-hidden="true" className="size-1 rounded-full bg-slate-300" />
                  <span className="text-slate-400">{item.date}</span>
                </span>
                <span className="mt-2.5 line-clamp-3 block text-[16px] font-bold leading-6 tracking-tight text-slate-900">
                  {item.title}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400 transition-colors group-hover:text-[#082b4c]">
                  Read story
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
