'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

type Service = {
  title: string;
  category: string;
  description: string;
  icon: string;
  image?: string;
  /** Full object-position class framing the subject, e.g. "object-[30%_20%]" */
  position?: string;
  href: string;
};

const services: Service[] = [
  { title: 'Portfolio Management Services', category: 'Wealth Creation', description: 'Sophisticated PMS strategies tailored to your risk profile for long-term capital appreciation.', icon: '/images/services/portfolio-managemant.svg', image: '/images/services/portfolio.webp', position: 'object-[62%_20%]', href: 'https://smcpms.com/' },
  { title: 'Equity / Commodity / Currency Trading', category: 'Broking', description: 'Advanced broking across equity, derivatives, currency and commodity with expert research.', icon: '/images/services/equity-commodity-currency-trading.svg', image: '/images/services/trading.webp', position: 'object-[25%_5%]', href: '/services/equity-commodity-trading' },
  { title: 'Forex & Commodity Hedging', category: 'Risk Management', description: 'Value-for-money hedging for clients with FX exposure — protect margins with precision.', icon: '/images/services/forex-commodity-hedging.svg', image: '/images/services/hedging.webp', position: 'object-[15%_40%]', href: '/services/forex-and-commodity-hedging' },
  { title: 'NRI Services', category: 'Global Indians', description: 'Repatriable & non-repatriable investing in Indian markets for NRIs and OCIs, made effortless.', icon: '/images/services/NRI-FPI-investments.svg', image: '/images/services/nri.webp', href: '/services/nri-services' },
  { title: 'FPI Services', category: 'Global Institutions', description: 'Seamless access via GIFT City IFSC for foreign investors tapping into India’s growth story.', icon: '/images/services/FPI-services.svg', image: '/images/services/fpi.webp', href: '/services/fpi-services' },
  { title: 'Real Estate Advisory', category: 'Real Assets', description: 'Professionally managed real-estate advisory to diversify and anchor your wealth.', icon: '/images/services/house.png', image: '/images/services/real-estate.webp', href: 'https://www.smcrealty.com/' },
  { title: 'IPOs', category: 'Primary Markets', description: 'Distribution of public issues through our nationwide branch network — never miss a listing.', icon: '/images/services/IPOs.svg', image: '/images/services/ipos.webp', href: '/services/ipos' },
  { title: 'AIF Cat 3 – GIFT City', category: 'Alternatives', description: 'Capital appreciation with low volatility, regardless of market direction.', icon: '/images/services/investment.png', href: 'https://smcifscaif.com/' },
  { title: 'Govt. & Corporate Bonds', category: 'Fixed Income', description: 'Stable income via government securities, corporate bonds and debt papers.', icon: '/images/services/investment.png', image: '/images/services/bonds.webp', href: '/services/govt-corporate-bonds-debt-papers' },
  { title: 'Unlisted Equities', category: 'Pre-IPO', description: 'Early access to unlisted shares of promising public limited companies before they list.', icon: '/images/services/unlisted-equities.svg', href: '/services/unlisted-equities' },
];

const CARD_STEP = 400;

export function FeatureCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  const updateState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    const index = Math.round(el.scrollLeft / CARD_STEP);
    setActive(Math.min(Math.max(index, 0), services.length - 1));
  }, []);

  useEffect(() => {
    updateState();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateState, { passive: true });
    window.addEventListener('resize', updateState);
    return () => {
      el.removeEventListener('scroll', updateState);
      window.removeEventListener('resize', updateState);
    };
  }, [updateState]);

  const scroll = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * CARD_STEP * 1.5, behavior: 'smooth' });
  };

  const goTo = (index: number) => {
    trackRef.current?.scrollTo({ left: index * CARD_STEP, behavior: 'smooth' });
  };

  // Drag-free (Apple-style) dragging
  const onPointerDown = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
  };

  return (
    <section id="services" aria-labelledby="feature-carousel-heading" className="overflow-hidden bg-[#fafaf8] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Header — Apple gallery style */}
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
              SMC Private Wealth
            </p>
            <h2
              id="feature-carousel-heading"
              className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#082b4c] sm:text-4xl lg:text-[44px]"
            >
              In House Investment Solutions.
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-6 text-[#596779]">
              A curated shelf of our own products — drag, swipe or use the arrows to explore.
            </p>
          </div>

          {/* Circular prev / next — Apple style */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous services"
              className="grid size-11 place-items-center rounded-full bg-[#f4ecd8] text-[#082b4c] transition hover:bg-[#eadbb5] active:scale-95 disabled:opacity-40"
            >
              <ArrowLeft className="size-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next services"
              className="grid size-11 place-items-center rounded-full bg-[#f4ecd8] text-[#082b4c] transition hover:bg-[#eadbb5] active:scale-95 disabled:opacity-40"
            >
              <ArrowRight className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>

      {/* Track — full-bleed, drag-free */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-2 pt-1 scroll-px-6 [scrollbar-width:none] active:cursor-grabbing sm:px-10 sm:scroll-px-10 lg:px-[max(4rem,calc((100vw-1440px)/2+4rem))] lg:scroll-px-[max(4rem,calc((100vw-1440px)/2+4rem))] [&::-webkit-scrollbar]:hidden"
      >
        {services.map((service, i) => (
          <article
            key={service.title}
            aria-label={`${String(i + 1).padStart(2, '0')} — ${service.title}`}
            className={`group relative flex h-[480px] w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] bg-[#082b4c] transition-transform duration-300 hover:-translate-y-1.5 sm:w-[360px] sm:max-w-[360px]`}
            onClickCapture={(e) => {
              // prevent accidental navigation after drag
              if (drag.current.moved) {
                e.preventDefault();
                e.stopPropagation();
                drag.current.moved = false;
              }
            }}
          >
            {service.image ? (
              <>
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 340px, 360px"
                  className={`pointer-events-none object-cover transition-transform duration-700 group-hover:scale-[1.04] ${service.position ?? "object-center"}`}
                  draggable={false}
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,43,76,0.22)_0%,rgba(8,43,76,0.08)_30%,rgba(6,25,45,0.88)_58%,rgba(6,25,45,0.98)_100%)]" aria-hidden="true" />
              </>
            ) : (
              <>
                <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#8a6b28]/25 blur-3xl" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-24 -left-16 size-60 rounded-full bg-black/25 blur-3xl" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,#0a2240_0%,#082b4c_55%,#0a1e38_100%)]" aria-hidden="true" />
              </>
            )}

            {/* Top row: category label + index */}
            <div className="relative flex items-start justify-between p-6">
              <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                {service.category}
              </span>
              <span className="text-[13px] font-medium tabular-nums text-white/60">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Bottom caption */}
            <div className="relative p-6 pt-0">
              {/* service icon chip */}
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-white/12 p-2 backdrop-blur-md ring-1 ring-white/20">
                <Image width={28} height={28} src={service.icon} alt="" aria-hidden="true" className="size-7 object-contain brightness-0 invert" draggable={false} />
              </span>
              <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.01em] text-white">
                {service.title}
              </h3>
              <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-white/70">
                {service.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <a
                  href={service.href}
                  target={service.href.startsWith('http') ? '_blank' : undefined}
                  rel={service.href.startsWith('http') ? 'noreferrer' : undefined}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#082b4c] transition hover:bg-[#f4ecd8]"
                >
                  Explore
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                </a>
                <span className="hidden text-xs font-medium tabular-nums text-white/50 sm:block">
                  {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </article>
        ))}

        {/* End spacer so last card can center */}
        <div className="w-1 shrink-0" aria-hidden="true" />
      </div>

      {/* Footer: dots + progress bar like Apple gallery */}
      <div className="mx-auto mt-8 flex max-w-[1440px] items-center gap-5 px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose service">
          {services.map((s, i) => (
            <button
              key={s.title}
              role="tab"
              aria-selected={active === i}
              aria-label={`Go to ${s.title}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i ? 'w-8 bg-[#082b4c]' : 'w-2 bg-[#082b4c]/20 hover:bg-[#082b4c]/40'
              }`}
            />
          ))}
        </div>
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#082b4c]/10" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[#8a6b28] transition-[width] duration-150"
            style={{ width: `${Math.max(progress * 100, 8)}%` }}
          />
        </div>
        <p className="shrink-0 text-xs font-medium tabular-nums text-[#64748b]">
          {String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
}
