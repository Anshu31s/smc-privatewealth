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
      <div className="mx-auto max-w-[1440px] px-6 py-3 sm:px-10 sm:py-10 lg:px-16">
        <dl className="grid grid-cols-1 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3.5 border-b border-slate-100 px-1 py-4 last:border-b-0 sm:flex-col sm:gap-0 sm:border-b-0 sm:px-2 sm:py-0 sm:text-center">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f4ecd8] text-[#8a6b28] sm:mx-auto sm:size-10 [&>svg]:size-[18px] [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.5] sm:[&>svg]:size-5">{stat.icon}</span>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:mt-0 sm:flex-col sm:gap-0">
                <dt className="min-w-0 flex-1 text-[11px] font-medium uppercase leading-[1.5] tracking-[0.08em] text-[#64748b] sm:order-2 sm:mt-1.5">{stat.label}</dt>
                <dd className="shrink-0 text-[22px] font-semibold tabular-nums leading-none tracking-tight text-[#082b4c] sm:order-1 sm:text-[28px] lg:text-[32px]"><CountUp value={stat.value} format={stat.format} start={visible} /></dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
