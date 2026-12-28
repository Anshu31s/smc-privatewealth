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

export function FeatureCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  // Number of scroll positions: slides − visible + 1 (e.g. 10 − 3 + 1 = 8 on desktop).
  const [positions, setPositions] = useState(services.length);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  // Card width + gap, measured from the DOM so scroll math stays correct at any breakpoint.
  const getStep = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 380;
    const card = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20;
    return (card?.offsetWidth ?? 360) + gap;
  }, []);

  const updateState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setIsStart(el.scrollLeft <= 4);
    setIsEnd(el.scrollLeft >= max - 4);
    const step = getStep();
    const visible = Math.max(1, Math.round(el.clientWidth / step));
    const maxIndex = Math.max(0, services.length - visible);
    setPositions(maxIndex + 1);
    const index = Math.round(el.scrollLeft / step);
    setActive(Math.min(Math.max(index, 0), maxIndex));
  }, [getStep]);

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
    trackRef.current?.scrollBy({ left: direction * getStep(), behavior: 'smooth' });
  };

  const goTo = (index: number) => {
    trackRef.current?.scrollTo({ left: index * getStep(), behavior: 'smooth' });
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

  const arrowClass =
    'grid size-11 place-items-center rounded-full bg-white text-[#082b4c] shadow-sm ring-1 ring-slate-900/10 transition hover:bg-[#082b4c] hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-35';

  return (
    <section id="services" aria-labelledby="feature-carousel-heading" className="overflow-hidden bg-[#fafaf8] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
              <span className="h-px w-10 bg-[#8a6b28]" aria-hidden="true" />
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

          {/* Prev / next */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={isStart}
              aria-label="Previous services"
              className={arrowClass}
            >
              <ArrowLeft className="size-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={isEnd}
              aria-label="Next services"
              className={arrowClass}
            >
              <ArrowRight className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>

      {/* Track — inside the container so the next card is fully hidden until scrolled */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 pt-2 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
      >
        {services.map((service, i) => (
          <article
            key={service.title}
            aria-label={`${String(i + 1).padStart(2, '0')} — ${service.title}`}
            className="group relative flex h-[500px] w-full shrink-0 snap-start flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_2px_16px_rgba(8,43,76,0.06)] ring-1 ring-slate-900/[0.07] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(8,43,76,0.14)] sm:w-[calc((100%_-_20px)/2)] lg:w-[calc((100%_-_40px)/3)]"
            onClickCapture={(e) => {
              // prevent accidental navigation after drag
              if (drag.current.moved) {
                e.preventDefault();
                e.stopPropagation();
                drag.current.moved = false;
              }
            }}
          >
            {/* Photo */}
            <div className="relative h-[218px] shrink-0 overflow-hidden bg-[#082b4c]">
              {service.image ? (
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 50vw, 424px"
                  className={`pointer-events-none object-cover transition-transform duration-700 group-hover:scale-[1.05] ${service.position ?? 'object-center'}`}
                  draggable={false}
                />
              ) : (
                <>
                  <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#8a6b28]/30 blur-3xl" aria-hidden="true" />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,#0a2240_0%,#082b4c_55%,#0a1e38_100%)]" aria-hidden="true" />
                  <Image
                    width={96}
                    height={96}
                    src={service.icon}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 object-contain opacity-25 brightness-0 invert"
                    draggable={false}
                  />
                </>
              )}
              <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#082b4c] shadow-sm">
                {service.category}
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Body */}
            <div className="relative flex flex-1 flex-col px-6 pb-6">
              {/* Icon chip overlapping the photo */}
              <span className="-mt-7 mb-4 inline-flex size-14 items-center justify-center self-start rounded-2xl bg-[#082b4c] shadow-md ring-4 ring-white">
                <Image width={28} height={28} src={service.icon} alt="" aria-hidden="true" className="size-7 object-contain brightness-0 invert" draggable={false} />
              </span>
              <h3 className="line-clamp-2 min-h-[56px] text-[21px] font-semibold leading-snug tracking-[-0.01em] text-[#082b4c]">
                {service.title}
              </h3>
              <p className="mt-2.5 line-clamp-3 min-h-[72px] text-sm leading-6 text-[#5b6b7c]">
                {service.description}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <a
                  href={service.href}
                  target={service.href.startsWith('http') ? '_blank' : undefined}
                  rel={service.href.startsWith('http') ? 'noreferrer' : undefined}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#082b4c]"
                >
                  Explore
                  <span className="grid size-8 place-items-center rounded-full border border-[#082b4c]/25 text-[#082b4c] transition duration-300 group-hover:border-[#082b4c] group-hover:bg-[#082b4c] group-hover:text-white">
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </a>
                <span className="text-xs font-medium tabular-nums text-slate-400">
                  {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Footer: dots + progress bar */}
      <div className="mt-6 flex items-center gap-5">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose service">
          {services.slice(0, positions).map((s, i) => (
            <button
              key={s.title}
              role="tab"
              aria-selected={active === i}
              aria-label={`Go to ${s.title}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i ? 'w-8 bg-[#082b4c]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-[#8a6b28] transition-[width] duration-150"
            style={{ width: `${Math.max(progress * 100, 8)}%` }}
          />
        </div>
        <p className="shrink-0 text-xs font-medium tabular-nums text-[#64748b]">
          {String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
        </p>
      </div>
      </div>
    </section>
  );
}
