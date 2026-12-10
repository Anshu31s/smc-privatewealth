"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { ALL_NEWS } from "@/lib/news";
import { BLOG_POSTS } from "@/lib/blog";
import { cn } from "@/lib/utils";

type Tab = "coverage" | "blog";

function MediaContent() {
  const params = useSearchParams();
  const initial: Tab = params.get("tab") === "blog" ? "blog" : "coverage";
  const [tab, setTab] = useState<Tab>(initial);
  const [index, setIndex] = useState(0);

  type DisplayItem = {
    title: string;
    excerpt: string;
    href: string;
    image: string;
    date: string;
    category: string;
    outlet: string;
  };
  const items: DisplayItem[] =
    tab === "coverage"
      ? ALL_NEWS.map((n) => ({
          title: n.title,
          excerpt: n.excerpt,
          href: n.href,
          image: n.image,
          date: n.date,
          category: n.category,
          outlet: n.outlet,
        }))
      : BLOG_POSTS.map((b) => ({
          title: b.title,
          excerpt: b.excerpt,
          href: b.href,
          image: b.image,
          date: b.date,
          category: "Blog",
          outlet: "SMC Private Wealth",
        }));
  const total = items.length;
  const featured = items[index % total];
  const grid = [1, 2, 3, 4].map((o) => items[(index + o) % total]);

  const switchTab = (t: Tab) => {
    setTab(t);
    setIndex(0);
  };

  return (
    <main className="mx-auto w-full max-w-[1200px] px-6 pb-20 pt-10 sm:px-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-slate-500">
        <Link href="/" className="transition-colors hover:text-slate-900">
          Home
        </Link>
        <ChevronRight aria-hidden className="size-3.5 text-slate-300" />
        <Link href="/media" className="transition-colors hover:text-slate-900">
          Media
        </Link>
        <ChevronRight aria-hidden className="size-3.5 text-slate-300" />
        <span aria-current="page" className="font-medium text-slate-900">
          {tab === "blog" ? "Blog" : "Coverage"}
        </span>
      </nav>

      {/* Tabs */}
      <div className="mt-8 flex items-center gap-8 border-b border-slate-200">
        {(
          [
            { id: "coverage", label: "Coverage" },
            { id: "blog", label: "Blog" },
          ] as { id: Tab; label: string }[]
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => switchTab(t.id)}
            aria-pressed={tab === t.id}
            className={cn(
              "-mb-px border-b-2 pb-3 text-[13px] font-semibold uppercase tracking-[0.18em] transition-colors",
              tab === t.id
                ? "border-slate-900 text-slate-900"
                : "border-transparent text-slate-400 hover:text-slate-700",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Featured */}
      <a
        key={featured.title}
        href={featured.href}
        target="_blank"
        rel="noreferrer"
        className="group mt-10 grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-12"
      >
        <span className="relative block aspect-[16/10] w-full overflow-hidden bg-white">
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className={
              tab === "blog"
                ? "object-contain"
                : "object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            }
          />
        </span>
        <span className="flex flex-col items-start justify-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            {featured.category}
          </span>
          <span className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 md:text-4xl">
            {featured.title}
          </span>
          <span aria-hidden="true" className="my-5 h-[3px] w-10 bg-slate-900" />
          <span className="max-w-md text-sm leading-6 text-slate-600">
            {featured.excerpt}
          </span>
          <span className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
            {featured.outlet} — {featured.date}
          </span>
        </span>
      </a>

      {/* Divider + arrows */}
      <div className="mt-12 flex items-center justify-end gap-1 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={() => setIndex((i) => (i - 1 + total) % total)}
          aria-label="Previous story"
          className="grid size-9 place-items-center text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft aria-hidden className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % total)}
          aria-label="Next story"
          className="grid size-9 place-items-center text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowRight aria-hidden className="size-4" />
        </button>
      </div>

      {/* Grid */}
      <div className="mt-2 grid gap-10 border-t border-slate-200 pt-8 sm:grid-cols-2 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200">
        {grid.map((item, i) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "group flex flex-col",
              i > 0 && "md:px-6",
              i === 0 && "md:pr-6",
            )}
          >
            <span className="relative block aspect-[16/9] w-full overflow-hidden bg-white">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className={
                  tab === "blog"
                    ? "object-contain"
                    : "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                }
              />
            </span>
            <span className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              {item.category}
            </span>
            <span className="mt-2 text-[19px] font-bold leading-snug tracking-tight text-slate-900">
              {item.title}
            </span>
            <span className="mt-2 line-clamp-4 text-[13px] leading-6 text-slate-600">
              {item.excerpt}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-slate-400 transition-colors group-hover:text-slate-900">
              Read story
              <ArrowUpRight aria-hidden className="size-3.5" />
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}

export default function MediaPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Suspense>
        <MediaContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
