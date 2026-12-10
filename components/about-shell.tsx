import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function AboutShell({
  title,
  eyebrow,
  intro,
  crumbs,
  children,
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  crumbs: { label: string; href?: string }[];
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-10 sm:px-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
        {crumbs.map((crumb, i) => (
          <span key={crumb.label} className="flex items-center gap-1.5">
            {i > 0 ? <ChevronRight aria-hidden className="size-3.5 text-slate-300" /> : null}
            {crumb.href ? (
              <Link href={crumb.href} className="transition-colors hover:text-slate-900">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-slate-900">
                {crumb.label}
              </span>
            )}
          </span>
        ))}
      </nav>

      <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
        {eyebrow ?? "About Us"}
      </p>
      <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl">
        {title}
      </h1>
      {intro ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-slate-600">{intro}</p>
      ) : null}

      <div className="mt-10">{children}</div>
    </main>
  );
}
