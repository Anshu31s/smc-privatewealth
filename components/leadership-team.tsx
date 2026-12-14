"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type Leader = {
  name: string;
  shortRole: string;
  role: string;
  image: string;
  bio: string[];
};

export function LeadershipTeam({ team }: { team: Leader[] }) {
  const [active, setActive] = useState(0);
  const member = team[active];

  return (
    <div>
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m, i) => {
          const selected = i === active;
          return (
            <div
              key={m.name}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`View ${m.name}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActive(i);
                }
              }}
              className="cursor-pointer outline-none"
            >
              <div>
                <span
                  className={cn(
                    "block relative aspect-[4/5] w-full overflow-hidden rounded-2xl transition",
                    selected
                      ? "ring-2 ring-[#8a6b28] ring-offset-2"
                      : "ring-1 ring-slate-200",
                  )}
                >
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </span>
              </div>
              <span className="mt-4 block text-center">
                <span className="block text-lg font-bold tracking-tight text-slate-900">
                  {m.name}
                </span>
                <span className="mt-1 block text-[13px] text-slate-500">{m.shortRole}</span>
              </span>
            </div>
          );
        })}
      </div>

      <article
        key={member.name}
        className="mt-12 overflow-hidden rounded-2xl bg-[#f5f5f4]"
      >
        <div className="grid md:grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
          <div className="relative min-h-64 md:min-h-[320px]">
            <Image
              src={member.image}
              alt={member.name}
              fill
              unoptimized
              draggable={false}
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
