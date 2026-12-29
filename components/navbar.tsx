'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Briefcase, ChevronDown, IndianRupee, Mail, Phone, TrendingUp, X } from 'lucide-react';

type ServiceLink = { label: string; href: string };

const services: { title: string; items: ServiceLink[] }[] = [
  { title: 'In House Investment Solutions', items: [
    { label: 'Portfolio Management Services', href: 'https://smcpms.com/' },
    { label: 'Equity/Commodity Trading', href: '/services/equity-commodity-trading' },
    { label: 'Forex & Commodity Hedging', href: '/services/forex-and-commodity-hedging' },
    { label: 'NRI Services', href: '/services/nri-services' },
    { label: 'FPI Services', href: '/services/fpi-services' },
    { label: 'Real Estate Advisory', href: 'https://www.smcrealty.com/' },
    { label: 'IPO Opportunities In Equity And Debt', href: '/services/ipos' },
    { label: 'AIF Cat III– GIFT City', href: 'https://smcifscaif.com/' },
    { label: 'Govt. & Corporate Bonds And Debt Papers', href: '/services/govt-corporate-bonds-debt-papers' },
    { label: 'Unlisted Equities', href: '/services/unlisted-equities' },
  ] },
  { title: 'Diversified Investment Solutions and Services (Third-Party Offerings)', items: [
    { label: 'Mutual Funds', href: '/services/mutual-funds' },
    { label: 'Alternative Investment Funds', href: '/services/alternative-investment-funds' },
    { label: 'Structured Products', href: '/services/structured-products' },
    { label: 'Risk Management Services (Insurance)', href: 'https://www.smcinsurance.com/' },
    { label: 'Fixed Income (NCDs/Bonds)', href: '/services/fixed-income' },
    { label: 'NPS', href: '/services/nps' },
    { label: 'Peer To Peer Lending', href: '/services/peer-to-peer-lending' },
  ] },
  { title: 'Specialized Services', items: [
    { label: 'Estate & Succession Planning', href: '/services/estate-succession-planning' },
    { label: 'Credit Solutions & Financing Services', href: 'https://www.indiakeloan.com/' },
    { label: 'Unclaimed Investments', href: '/services/unclaimed-investments' },
    { label: 'Debt Syndication', href: 'https://smccapitals.com/' },
    { label: 'Investment Banking Services', href: 'https://smccapitals.com/' },
    { label: 'M&A/ PE Advisory', href: 'https://smccapitals.com/' },
  ] },
];

const navItems: { label: string; href: string; menu?: string[]; menuBase?: string; megaMenu?: boolean }[] = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT US', href: '/about-us', menu: ['Core Values', 'Leadership', 'History', 'Giving Back', 'Awards'], menuBase: '/about-us' },
  { label: 'SERVICES', href: '/services' },
  { label: 'WHY US', href: '/why-us' },
  { label: 'PARTNER US', href: '/partner-us' },
  { label: 'MEDIA', href: '/media' },
  { label: 'KNOWLEDGE HUB', href: '/knowledge-hub', menu: ['Glossary', 'Mutual Funds', 'Bonds', 'Calculators', 'Newsletters', 'Downloads'] },
  { label: 'CONTACT US', href: '/contact-us' },
];

const menuLink = (item: { href: string; menuBase?: string }, entry: string) =>
  `${item.menuBase ?? item.href}/${entry.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen ]);

  useEffect(() => {
    if (!loginOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLoginOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [loginOpen ]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileMenu(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-1 py-2 sm:gap-6 sm:px-8 sm:py-3" aria-label="Main navigation">
        <Link href="/" className="flex min-w-0 shrink flex-col items-center gap-2 sm:w-64 sm:shrink-0" aria-label="SMC Private Wealth home">
          <img src="/images/smc-private-wealth-logo-gold.png" alt="SMC Private Wealth" className="h-7 w-auto max-w-[11rem] object-contain object-left sm:h-10 sm:w-60 sm:max-w-none sm:object-center" />
          {/* <span className="mr-6 self-end whitespace-nowrap text-right text-[8px] font-normal leading-tight tracking-tight text-[#082b4c]">A Wealth Management Vertical of SMC Global Securities Limited</span> */}
        </Link>
        <div className="hidden items-center gap-1 xl:absolute xl:left-1/2 xl:top-1/2 xl:flex xl:-translate-x-1/2 xl:-translate-y-1/2">
          {navItems.map((item) => (
            <div key={item.label} className="group relative">
              <a href={item.href} className="inline-flex items-center gap-1.5 rounded-md px-2 py-3 text-[12px] font-medium tracking-wide text-slate-700 transition-colors hover:text-[#082b4c]">
                {item.label}
                {(item.menu || item.megaMenu) && <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>}
              </a>
              {item.menu && <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <p className="px-3 pb-2 pt-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-400">{item.label}</p>
                {item.menu.map((entry) => <a key={entry} href={menuLink(item, entry)} className="block rounded-lg px-3 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#082b4c]">{entry}</a>)}
              </div>}
              {item.megaMenu && <div className="invisible absolute left-1/2 top-full z-50 w-[min(1000px,calc(100vw-2rem))] -translate-x-1/2 translate-y-2 overflow-hidden rounded-xl border border-slate-200 bg-white opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="grid grid-cols-3 divide-x divide-slate-200">
                  {services.map((column) => <section key={column.title} className="p-5 xl:p-6"><h3 className="mb-4 text-sm font-semibold leading-5 text-slate-900">{column.title}</h3><ul className="space-y-1">{column.items.map((entry) => <li key={entry.label}><a href={entry.href} target={entry.href.startsWith('http') ? '_blank' : undefined} rel={entry.href.startsWith('http') ? 'noreferrer' : undefined} className="block rounded-md px-2 py-1.5 text-[14px] leading-5 text-slate-700 hover:bg-slate-50 hover:text-[#082b4c]">{entry.label}</a></li>)}</ul></section>)}
                </div>
              </div>}
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setLoginOpen(true)} className="hidden shrink-0 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 xl:inline-flex">Login <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        <button type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)} className="grid size-10 shrink-0 place-items-center rounded-full text-slate-800 transition-colors hover:bg-slate-100 hover:text-[#082b4c] xl:hidden"><span aria-hidden="true" className="relative block h-3 w-[18px]"><span className={`absolute left-0 top-0 h-[2px] rounded-full bg-current transition-all duration-300 ${mobileOpen ? 'top-1/2 w-[18px] -translate-y-1/2 rotate-45' : 'w-[18px]'}`} /><span className={`absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-current transition-all duration-300 ${mobileOpen ? 'w-0 opacity-0' : 'w-2.5'}`} /><span className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-current transition-all duration-300 ${mobileOpen ? 'bottom-1/2 w-[18px] translate-y-1/2 -rotate-45' : 'w-[18px]'}`} /></span></button>
      </nav>
      {/* Mobile sidebar — slide-in drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div key="mobile-sidebar" className="xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobile}
              aria-hidden="true"
              className="fixed inset-0 z-[90] bg-[#081a2c]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-[95] flex w-[86vw] max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <img src="/images/smc-private-wealth-logo-gold.png" alt="SMC Private Wealth" className="h-7 w-auto max-w-[11rem] object-contain object-left" />
                <button type="button" onClick={closeMobile} aria-label="Close menu" className="grid size-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
              <motion.nav
                aria-label="Mobile navigation"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
                className="flex-1 overflow-y-auto px-2 py-3"
              >
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0, transition: { duration: 0.25 } } }}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center gap-3 px-3">
                      <span aria-hidden="true" className="text-[11px] font-bold tabular-nums text-slate-300">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <a onClick={closeMobile} href={item.href} className="flex-1 py-3.5 text-sm font-semibold tracking-wide text-slate-800">
                        {item.label}
                      </a>
                      {(item.menu || item.megaMenu) && (
                        <button
                          type="button"
                          aria-label={`Show ${item.label} links`}
                          aria-expanded={mobileMenu === item.label}
                          onClick={() => setMobileMenu(mobileMenu === item.label ? null : item.label)}
                          className="grid size-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100"
                        >
                          <ChevronDown aria-hidden className={`size-4 transition-transform ${mobileMenu === item.label ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    {item.menu && mobileMenu === item.label && (
                      <div className="pb-3 pl-11 pr-3">
                        {item.menu.map((entry) => (
                          <a key={entry} onClick={closeMobile} href={menuLink(item, entry)} className="block rounded-lg px-3 py-2.5 text-sm text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#082b4c]">
                            {entry}
                          </a>
                        ))}
                      </div>
                    )}
                    {item.megaMenu && mobileMenu === item.label && (
                      <div className="space-y-4 pb-4 pl-11 pr-3">
                        {services.map((column) => (
                          <section key={column.title}>
                            <h3 className="py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">{column.title}</h3>
                            {column.items.map((entry) => (
                              <a key={entry.label} onClick={closeMobile} href={entry.href} target={entry.href.startsWith('http') ? '_blank' : undefined} rel={entry.href.startsWith('http') ? 'noreferrer' : undefined} className="block rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#082b4c]">
                                {entry.label}
                              </a>
                            ))}
                          </section>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.nav>
              <div className="border-t border-slate-100 p-4">
                <button
                  type="button"
                  onClick={() => { closeMobile(); setLoginOpen(true); }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#082b4c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0e3a63]"
                >
                  Login <ArrowUpRight aria-hidden className="size-4" />
                </button>
                <div className="mt-3 flex items-center justify-center gap-5 text-xs text-slate-500">
                  <a href="tel:+911140815200" className="inline-flex items-center gap-1.5 hover:text-[#082b4c]">
                    <Phone aria-hidden className="size-3.5" /> +91-11-40815200
                  </a>
                  <a href="mailto:contactus@smcwealth.com" className="inline-flex items-center gap-1.5 hover:text-[#082b4c]">
                    <Mail aria-hidden className="size-3.5" /> Email us
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
      {loginOpen && <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#081a2c]/60 p-4 backdrop-blur-md" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLoginOpen(false); }}>
        <div role="dialog" aria-modal="true" aria-label="Client login options" className="m-auto w-full max-w-3xl">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">{[{ name: "PMS", hint: "Portfolio management", href: "https://pms.smcprivatewealth.com/login", icon: <Briefcase aria-hidden="true" className="size-5 sm:size-[22px]" strokeWidth={1.6} /> }, { name: "Mutual Funds", hint: "Funds & SIPs", href: "https://www.smceasyinvest.com/", icon: <IndianRupee aria-hidden="true" className="size-5 sm:size-[22px]" strokeWidth={1.6} /> }, { name: "Stocks", hint: "Broking & trading", href: "https://www.smctradeonline.com/#registration", icon: <TrendingUp aria-hidden="true" className="size-5 sm:size-[22px]" strokeWidth={1.6} /> }].map((option) => <a key={option.name} href={option.href} target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-2.5 rounded-2xl border border-white/60 bg-white px-2 py-7 text-center shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] transition hover:bg-slate-50 sm:gap-3 sm:p-6"><span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f4ecd8] text-[#082b4c] sm:size-14">{option.icon}</span><span className="min-w-0"><span className="block text-sm font-semibold leading-5 text-slate-900 sm:text-[15px]">{option.name}</span><span className="mt-0.5 hidden truncate text-xs leading-5 text-slate-500 sm:block">{option.hint}</span></span><ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-slate-300 transition group-hover:translate-x-px group-hover:text-[#082b4c]" /></a>)}</div>
        </div>
      </div>}
    </header>
  );
}







