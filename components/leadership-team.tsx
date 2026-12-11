"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type Leader = {
  name: string;
  role: string;
  shortRole: string;
  image: string;
  bio: string[];
};

export function LeadershipTeam({ team }: { team: Leader[] }) {
  const [active, setActive] = useState(0);
  const member = team[active];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Management team"
        className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {team.map((m, i) => {
          const selected = i === active;
          return (
            <button
              key={m.name}
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(i)}
              className={cn(
                "flex w-56 shrink-0 items-center gap-3 rounded-2xl border p-3 text-left transition sm:w-64",
                selected
                  ? "border-[#082b4c] bg-[#082b4c] text-white"
                  : "border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50",
              )}
            >
              <span className="relative block size-12 shrink-0 overflow-hidden rounded-full bg-[#f5f5f4]">
                <Image
                  src={m.image}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold">{m.name}</span>
                <span
                  className={cn(
                    "block truncate text-[11px] uppercase tracking-wider",
                    selected ? "text-white/65" : "text-slate-500",
                  )}
                >
                  {m.shortRole}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <article
        key={member.name}
        className="mt-6 overflow-hidden rounded-2xl bg-[#f5f5f4]"
      >
        <div className="grid md:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
          <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[340px]">
            <Image
              src={member.image}
              alt={member.name}
              fill
              sizes="(max-width: 768px) 100vw, 300px"
              className="object-cover object-top"
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="flex items-center justify-between text-[11px] font-bold tabular-nums tracking-[0.22em] text-slate-400">
              <span className="uppercase">Management</span>
              <span>
                {String(active + 1).padStart(2, "0")} / {String(team.length).padStart(2, "0")}
              </span>
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {member.name}
            </h3>
            <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.08em] text-[#8a6b28]">
              {member.role}
            </p>
            <div className="mt-4 space-y-3">
              {member.bio.map((para, i) => (
                <p key={i} className="text-[15px] leading-7 text-slate-600">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
