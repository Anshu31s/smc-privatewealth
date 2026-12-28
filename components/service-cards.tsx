"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { SERVICE_DETAILS, type ServiceIndexEntry } from "@/lib/services";

function DetailBody({ slug }: { slug: string }) {
  const detail = SERVICE_DETAILS.find((s) => s.slug === slug);
  if (!detail) return null;
  return (
    <div className="mt-5">
      {detail.intro.map((para) => (
        <p key={para.slice(0, 48)} className="mb-3 text-[15px] leading-7 text-slate-700 last:mb-0">
          {para}
        </p>
      ))}
      {detail.points.length > 0 ? (
        <ul className="mt-4 space-y-2.5">
          {detail.points.map((point) => (
            <li key={point} className="flex gap-3 text-[15px] leading-7 text-slate-700">
              <span aria-hidden className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#8a6b28]" />
              {point}
            </li>
          ))}
        </ul>
      ) : null}
      {(detail.sections ?? []).map((section, i) => (
        <section key={section.heading ?? `sec-${i}`} className="mt-6">
          {section.heading ? (
            <h3 className="text-lg font-bold tracking-tight text-slate-900">{section.heading}</h3>
          ) : null}
          {(section.paragraphs ?? []).map((para) => (
            <p key={para.slice(0, 48)} className="mb-3 text-[15px] leading-7 text-slate-700 last:mb-0">
              {para}
            </p>
          ))}
          {(section.bullets ?? []).length > 0 ? (
            <ul className="mt-3 space-y-2.5">
              {(section.bullets ?? []).map((bullet) => (
                <li key={bullet.slice(0, 64)} className="flex gap-3 text-[15px] leading-7 text-slate-700">
                  <span aria-hidden className="mt-[11px] size-1.5 shrink-0 rounded-full bg-[#8a6b28]" />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

export function ServiceCards({ entries }: { entries: ServiceIndexEntry[] }) {
  const [selected, setSelected] = useState<ServiceIndexEntry | null>(null);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const close = () => setSelected(null);
  const slug = selected && !selected.external ? selected.href.split("/").pop() ?? "" : "";

  return (
    <>
      <div className="services-service-grid [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:0_30px] max-[480px]:[grid-template-columns:1fr]">
        {entries.map((entry) =>
          entry.external ? (
            <a
              key={entry.title}
              href={entry.href}
              target="_blank"
              rel="noreferrer"
              className={`${"services-service-card [display:flex] [flex-direction:column] [border-top:1px_solid_#dfe5ea] [padding:23px_0] [transition:border-color_.2s] [&:hover]:[border-color:#082b4c] [&_h3]:[font-size:17px] [&_h3]:[font-weight:600] [&_h3]:[line-height:1.45] [&_h3]:[margin:8px_0] [&_p]:[color:#536171] [&_p]:[font-size:14px] [&_p]:[line-height:1.7] [&_p]:[margin-bottom:18px] [&:hover_.services-card-action_svg]:[transform:translate(2px,_-2px)]"} cursor-pointer text-left`}
            >
              <span className="services-card-category [font-size:11px] [font-weight:500] [color:#64748b]">{entry.category}</span>
              <h3>{entry.title}</h3>
              <p>{entry.brief}</p>
              <span className="services-card-action [display:flex] [align-items:center] [justify-content:space-between] [gap:15px] [font-size:12px] [font-weight:500] [margin-top:auto] [&_svg]:[color:#64748b] [&_svg]:[transition:transform_.2s]">
                Visit specialist website
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <button
              key={entry.title}
              type="button"
              onClick={() => setSelected(entry)}
              className={`${"services-service-card [display:flex] [flex-direction:column] [border-top:1px_solid_#dfe5ea] [padding:23px_0] [transition:border-color_.2s] [&:hover]:[border-color:#082b4c] [&_h3]:[font-size:17px] [&_h3]:[font-weight:600] [&_h3]:[line-height:1.45] [&_h3]:[margin:8px_0] [&_p]:[color:#536171] [&_p]:[font-size:14px] [&_p]:[line-height:1.7] [&_p]:[margin-bottom:18px] [&:hover_.services-card-action_svg]:[transform:translate(2px,_-2px)]"} cursor-pointer text-left`}
              aria-haspopup="dialog"
            >
              <span className="services-card-category [font-size:11px] [font-weight:500] [color:#64748b]">{entry.category}</span>
              <h3>{entry.title}</h3>
              <p>{entry.brief}</p>
              <span className="services-card-action [display:flex] [align-items:center] [justify-content:space-between] [gap:15px] [font-size:12px] [font-weight:500] [margin-top:auto] [&_svg]:[color:#64748b] [&_svg]:[transition:transform_.2s]">
                Explore service
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </button>
          ),
        )}
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#081a2c]/60 p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onMouseDown={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] sm:rounded-3xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a6b28]">
                  {selected.category}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close details"
                className="grid size-9 shrink-0 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>

            {selected.external ? (
              <p className="mt-4 text-[15px] leading-7 text-slate-700">{selected.brief}</p>
            ) : (
              <DetailBody slug={slug} />
            )}

            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-full bg-[#082b4c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e3a63]"
              >
                Get in touch
              </Link>
              {selected.external ? (
                <a
                  href={selected.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-[#082b4c]"
                >
                  Visit website
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              ) : null}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
