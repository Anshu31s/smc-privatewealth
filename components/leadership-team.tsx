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

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-3.5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-3.5">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-3.5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com/SMCPrivateWealth", Icon: FacebookIcon },
  { label: "X", href: "https://twitter.com/SMCPvtWealth", Icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/smc-wealth-private", Icon: LinkedInIcon },
];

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
              <div className="relative">
                <span
                  className={cn(
                    "block aspect-[4/5] w-full overflow-hidden rounded-2xl transition",
                    selected
                      ? "ring-2 ring-[#8a6b28] ring-offset-2"
                      : "ring-1 ring-slate-200",
                  )}
                >
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                </span>
                <span className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#082b4c]/95 px-4 py-2.5 text-white shadow-lg backdrop-blur">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${m.name} on ${label}`}
                      onClick={(e) => e.stopPropagation()}
                      className="grid size-7 place-items-center rounded-full transition hover:bg-white/15"
                    >
                      <Icon />
                    </a>
                  ))}
                </span>
              </div>
              <span className="mt-8 block text-center">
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
