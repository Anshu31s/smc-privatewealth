"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ALL_NEWS } from "@/lib/news";

const NEWS = ALL_NEWS.slice(0, 3);

export function LatestNews() {
  return (
    <section
      aria-labelledby="latest-news-heading"
      className="grid w-full gap-10 bg-white px-6 py-14 sm:px-10 sm:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-14 lg:px-16"
    >
          {/* Left intro */}
          <div className="flex flex-col items-start">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
              SMC Private Wealth
            </p>
            <h2
              id="latest-news-heading"
              className="mt-3 text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl"
            >
              Latest
              <br />
              News
            </h2>
            <p className="mt-5 max-w-xs text-[15px] leading-7 text-slate-600">
              Market views, interviews and milestones from our team — curated
              from our latest media coverage.
            </p>
            <a
              href="/media?tab=coverage"
              className="group relative mt-8 inline-flex items-center gap-2 pl-2 text-[15px] font-semibold text-slate-900"
            >
              <span
                aria-hidden="true"
                className="absolute -left-2 top-1/2 size-14 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#d6b764] to-[#d6b764]/10 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="relative">View All News</span>
            </a>
          </div>

          {/* Right list */}
          <div className="flex flex-col gap-4">
            {NEWS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-[#f5f5f4] p-4 transition-colors hover:bg-[#efefec] sm:gap-5 sm:p-5"
              >
                <span className="relative block size-20 shrink-0 overflow-hidden rounded-xl bg-white sm:size-24">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 80px, 96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                    <span className="text-[#8a6b28]">{item.category}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-slate-300" />
                    <span className="text-slate-400">{item.date}</span>
                  </span>
                  <span className="mt-2 line-clamp-3 block text-[15px] font-bold leading-6 tracking-tight text-slate-900 decoration-[#082b4c] decoration-2 underline-offset-4 group-hover:underline sm:text-[17px] sm:leading-7">
                    {item.title}
                  </span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center self-start text-slate-400 transition-colors group-hover:text-[#082b4c] sm:self-center">
                  <ArrowUpRight aria-hidden className="size-6" strokeWidth={1.8} />
                </span>
              </a>
            ))}
          </div>
    </section>
  );
}
