'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 440, format: (n: number) => `${Math.round(n)}+`, label: 'Covers across India', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.2"/></svg> },
  { value: 3400, format: (n: number) => `${Math.round(n).toLocaleString('en-IN')}+`, label: 'Workforce of employees', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19M16 5.5a3 3 0 0 1 0 5.8M17 14a4 4 0 0 1 3.5 4v1"/></svg> },
  { value: 20, format: (n: number) => `${Math.round(n)} Lacs`, label: 'Unique clients', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 20v-1.5a4.5 4.5 0 0 0-4.5-4.5h-5A4.5 4.5 0 0 0 2 18.5V20"/><circle cx="9" cy="7" r="4"/><path d="M16 11a4 4 0 1 0 0-8"/></svg> },
  { value: 2400, format: (n: number) => `${Math.round(n).toLocaleString('en-IN')}+`, label: 'Large network of sub-brokers & authorised persons', icon: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.8 7.2-4.5 8.5m6.9-8.5 4.5 8.5M7.5 18h9"/></svg> },
];

function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function CountUp({ value, format, start, duration = 1600 }: { value: number; format: (n: number) => string; start: boolean; duration?: number }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const progress = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value, duration]);
  return <>{format(current)}</>;
}

export function StatsStrip() {
  const { ref, visible } = useInViewOnce<HTMLElement>();

  return (
    <section ref={ref} aria-label="SMC in numbers" className="border-b border-slate-100 bg-white text-[#082b4c]">
      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0 lg:divide-x lg:divide-slate-200">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-center gap-3 px-1 sm:gap-5 lg:px-8">
              {/* Icon badge with partial accent ring (gap at top-left, like the reference) */}
              <span className="relative grid size-16 shrink-0 place-items-center sm:size-20 lg:size-24">
                <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                  <circle cx="50" cy="50" r="46" fill="#f4f4f5" stroke="#e5e7eb" strokeWidth="2.5" />
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="#e85d0c"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray={visible ? '252 289' : '0 289'}
                    style={{ transition: 'stroke-dasharray 1.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                  />
                </svg>
                <span className="relative text-[#082b4c] [&>svg]:size-6 [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.5] sm:[&>svg]:size-7 lg:[&>svg]:size-8">{stat.icon}</span>
              </span>
              <div className="flex min-w-0 flex-col items-start text-left">
                <dd className="order-1 text-[22px] font-bold tabular-nums leading-none tracking-tight text-[#0b2239] sm:text-3xl lg:text-4xl"><CountUp value={stat.value} format={stat.format} start={visible} /></dd>
                <dt className="order-2 mt-2 text-[10px] font-semibold uppercase leading-[1.5] tracking-[0.12em] text-slate-500 sm:text-[11px]">{stat.label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
