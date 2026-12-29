'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, BookOpen, ChevronRight, FileText, Search } from 'lucide-react';
import { bondGuide, fundGuide, glossary, hubSections } from '@/lib/knowledge-hub';
import { HubCalculators } from '@/components/hub-calculators';

const container = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16';
const button = 'inline-flex items-center justify-center gap-2 border border-[#c6a566] px-5 py-3 text-sm font-medium transition hover:bg-[#f7f3e9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b28]';

export function HubPage({ section }: { section: string }) {
  const item = hubSections.find((entry) => entry.slug === section)!;
  return <main id="main">
    <section className="relative overflow-hidden border-b border-[#e9e2d3] bg-[#f8f5ec]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 size-[480px] rotate-12 rounded-full border-[42px] border-[#082b4c]/[0.025] after:absolute after:inset-12 after:rounded-full after:border-[32px] after:border-[#8a6b28]/[0.04]" />
      <div className={`${container} relative py-10 sm:py-14`}>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#85734e] sm:text-sm"><Link href="/">Home</Link><ChevronRight className="size-3" aria-hidden /><Link href="/knowledge-hub">Knowledge Hub</Link><ChevronRight className="size-3" aria-hidden /><span aria-current="page" className="text-[#082b4c]">{item.label}</span></nav>
        <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-[56px]">{item.title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">{item.description}</p>
      </div>
    </section>
    <nav aria-label="Knowledge Hub" className="border-b border-[#e9e2d3] bg-white">
      <div className={`${container} flex flex-wrap items-center gap-2 py-5 sm:gap-3`}>
        <Link href="/knowledge-hub" className="mr-3 w-full py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a6b28] xl:w-auto">Knowledge Hub</Link>
        {hubSections.map((entry) => <Link key={entry.slug} href={`/knowledge-hub/${entry.slug}`} aria-current={section === entry.slug ? 'page' : undefined} className={`border px-4 py-3 text-sm transition sm:px-5 sm:text-base ${section === entry.slug ? 'border-[#c6a566] bg-[#f8f5ec] font-semibold' : 'border-slate-200 hover:border-[#c6a566] hover:bg-[#faf8f2]'}`}>{entry.label}</Link>)}
      </div>
    </nav>
    <div className={`${container} py-10 sm:py-14`}>
      {section === 'glossary' && <Glossary />}
      {(section === 'mutual-funds' || section === 'bonds') && <Guide funds={section === 'mutual-funds'} />}
      {section === 'calculators' && <HubCalculators />}
      {section === 'newsletters' && <Newsletters />}
      {section === 'downloads' && <Downloads />}
      <div className="mt-12 border-t border-slate-200 pt-6 text-xs leading-6 text-slate-500"><p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a6b28]">Investor information</p>General educational information only. It does not consider your individual circumstances and is not an investment recommendation. Investments carry risk; read the applicable product documents carefully.</div>
    </div>
  </main>;
}

function SearchBox({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <label className="flex max-w-xl items-center gap-3 border border-slate-300 bg-white px-4 focus-within:border-[#8a6b28]"><Search aria-hidden className="size-5 shrink-0 text-[#8a6b28]" /><input type="search" aria-label={label} placeholder={label} value={value} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none" /></label>;
}

function Glossary() {
  const [query, setQuery] = useState('');
  const matches = glossary.filter((term) => term.join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  const letters = [...new Set(matches.map(([term]) => term[0]))];
  return <><SearchBox value={query} onChange={setQuery} label="Search the glossary" /><p role="status" className="mt-3 text-xs text-slate-500">{matches.length} terms</p>
    <nav aria-label="Glossary alphabet" className="my-8 flex flex-wrap gap-2 border-y border-slate-200 py-4">{letters.map((letter) => <a key={letter} href={`#g-${letter}`} className="grid size-9 place-items-center border border-slate-200 text-sm hover:border-[#b89b60] hover:bg-[#f8f5ec]">{letter}</a>)}</nav>
    {letters.map((letter) => <section key={letter} id={`g-${letter}`} className="mb-9 grid scroll-mt-28 gap-4 sm:grid-cols-[64px_1fr]"><h2 className="font-serif text-4xl text-[#9b7d3e]">{letter}</h2><dl className="divide-y divide-slate-200">{matches.filter(([term]) => term[0] === letter).map(([term, definition, category]) => <div key={term} className="grid gap-2 py-5 first:pt-1 md:grid-cols-[220px_1fr_auto] md:gap-6"><dt className="text-base font-semibold">{term}</dt><dd className="text-sm leading-7 text-slate-600">{definition}</dd><dd className="w-fit self-start bg-[#f7f5ef] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#85734e]">{category}</dd></div>)}</dl></section>)}
    {!matches.length && <p className="py-10 text-slate-500">No terms found. Try another word or ask our team.</p>}<Callout title="A term you cannot find?" text="Tell us the word and our team can help explain it." />
  </>;
}

function Guide({ funds }: { funds: boolean }) {
  const sections = funds ? fundGuide : bondGuide;
  return <><div className="grid items-start gap-12 lg:grid-cols-[1fr_260px]"><article>{sections.map(([title, text], index) => <section key={title} id={`topic-${index}`} className="mb-9 scroll-mt-28 border-b border-slate-200 pb-8 last:border-0"><h2 className="mb-4 font-serif text-2xl sm:text-3xl">{title}</h2><p className="max-w-3xl text-[15px] leading-8 text-slate-600">{text}</p></section>)}</article><aside className="border border-[#e7dfcf] bg-[#faf8f2] p-6 lg:sticky lg:top-28"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a6b28]">On this page</p><nav aria-label="Article contents" className="flex flex-col gap-3">{sections.map(([title], index) => <a href={`#topic-${index}`} key={title} className="text-sm text-slate-600 hover:text-[#8a6b28]">{title}</a>)}</nav><div className="mt-7 border-t border-[#e7dfcf] pt-5"><h3 className="font-serif text-xl">Talk it through</h3><p className="my-3 text-xs leading-6 text-slate-500">Have a question about how this fits your circumstances?</p><Link className={button} href="/contact-us">Contact our team <ArrowUpRight className="size-4" aria-hidden /></Link></div></aside></div>
    <div className="mb-10 flex flex-wrap items-center justify-between gap-5 bg-[#f8f5ec] p-6"><p className="max-w-xl text-sm leading-7 text-slate-600">Explore how our team can help with {funds ? 'scheme selection, transactions and reporting across fund houses' : 'government securities, corporate bonds and fixed income'}.</p><Link href={funds ? '/services/mutual-funds' : '/services/govt-corporate-bonds-debt-papers'} className={button}>Explore our service <ArrowUpRight className="size-4" aria-hidden /></Link></div>
    <h2 className="mb-5 font-serif text-3xl">Common questions</h2>{(funds ? [['Is a SIP a product?', 'A SIP is a way of investing at regular intervals into a mutual fund scheme, rather than a separate investment product.'], ['Can I lose money?', 'Yes. Returns are not guaranteed and the value of units can rise or fall.'], ['How soon can I redeem?', 'Redemption timing, exit loads and any lock-in depend on the scheme. Check its documents.']] : [['Are bonds risk-free?', 'No. Risks include issuer default, market price changes and limited liquidity. The level of each risk varies by instrument.'], ['Can I get my money back early?', 'You may be able to sell before maturity if a buyer is available, but the price may be lower than you paid.'], ['What is the minimum investment?', 'Minimum applications and trading lots vary by issue. Check the offer document.']]).map(([question, answer]) => <details key={question} className="border-b border-slate-200 py-5"><summary className="cursor-pointer text-sm font-semibold">{question}</summary><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{answer}</p></details>)}
  </>;
}

function Callout({ title, text }: { title: string; text: string }) {
  return <section className="mt-10 flex flex-wrap items-center justify-between gap-6 border border-[#e7dfcf] bg-[#faf8f2] p-7 sm:p-9"><div><h2 className="font-serif text-2xl">{title}</h2><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></div><Link href="/contact-us" className={button}>Ask us <ArrowUpRight className="size-4" aria-hidden /></Link></section>;
}

function Newsletters() {
  return <><section className="grid gap-8 border border-[#e7dfcf] bg-[#faf8f2] p-7 sm:p-10 md:grid-cols-[1fr_auto]"><div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a6b28]">Investor perspectives</p><h2 className="mt-4 font-serif text-3xl sm:text-4xl">The Wealth Brief</h2><p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">A space for thoughtful perspectives on investing and wealth. Published issues will be available here to read before you request future updates.</p><p className="mt-4 text-sm text-[#85734e]">No newsletter issues are available here yet.</p><Link href="/contact-us" className={`${button} mt-6`}>Enquire about newsletters <ArrowUpRight className="size-4" aria-hidden /></Link></div><BookOpen aria-hidden className="size-20 self-center text-[#c1aa77]" strokeWidth={1} /></section>
    <h2 className="mb-6 mt-12 font-serif text-3xl">More from SMC Private Wealth</h2><div className="grid gap-5 md:grid-cols-3">{[['Media & market views', 'Interviews, perspectives and updates from our team.', '/media'], ['Latest news', 'Explore published news and company milestones.', '/news'], ['Build your knowledge', 'Understand the terms behind investment decisions.', '/knowledge-hub/glossary']].map(([title, text, href]) => <Link key={title} href={href} className="group border border-slate-200 p-6 transition hover:border-[#b89b60]"><FileText aria-hidden className="mb-6 size-6 text-[#9b7d3e]" /><h3 className="font-serif text-xl">{title}</h3><p className="my-3 text-sm leading-7 text-slate-500">{text}</p><span className="inline-flex items-center gap-2 text-xs font-semibold text-[#8a6b28]">Explore <ArrowUpRight aria-hidden className="size-4" /></span></Link>)}</div>
  </>;
}

const documents = [
  ['Account opening', 'Trading and demat account opening form'], ['Account opening', 'KYC application form for individuals'], ['Account opening', 'Nomination form'], ['Account opening', 'Bank mandate and ECS form'],
  ['Portfolio Management Services', 'PMS Disclosure Document'], ['Portfolio Management Services', 'PMS client agreement'], ['Portfolio Management Services', 'Most Important Terms and Conditions'], ['Portfolio Management Services', 'PMS fee illustration'],
  ['Mutual funds', 'Common application form'], ['Mutual funds', 'SIP registration and mandate form'], ['Mutual funds', 'Transmission request form'],
  ['NRI', 'PIS account opening checklist'], ['NRI', 'FEMA declaration'], ['NRI', 'Form 15CA / 15CB guidance note'],
  ['Regulatory and policy', 'Rights and obligations of stock brokers and clients'], ['Regulatory and policy', 'Risk disclosure document'], ['Regulatory and policy', 'Policies and procedures'], ['Regulatory and policy', 'Tariff sheet'],
];
function Downloads() {
  const [query, setQuery] = useState('');
  const matches = documents.filter((doc) => doc.join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  const groups = [...new Set(matches.map(([group]) => group))];
  return <><SearchBox value={query} onChange={setQuery} label="Search documents" /><p role="status" className="mt-3 text-xs text-slate-500">{matches.length} documents · 1 available PDF; request other forms from our team</p>
    <nav aria-label="Document categories" className="my-8 flex flex-wrap gap-2">{groups.map((group) => <a key={group} href={`#${group.replaceAll(' ', '-')}`} className="border border-slate-200 px-3 py-2 text-xs hover:border-[#b89b60]">{group}</a>)}</nav>
    {groups.map((group) => <section key={group} id={group.replaceAll(' ', '-')} className="mb-10 scroll-mt-28"><h2 className="mb-4 font-serif text-2xl">{group}</h2><div className="border-t border-slate-200">{matches.filter(([category]) => category === group).map(([, title]) => { const available = title === 'PMS Disclosure Document'; return <div key={title} className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 py-5"><div className="flex items-start gap-3"><FileText aria-hidden className="mt-1 size-5 shrink-0 text-[#9b7d3e]" /><div><h3 className="text-sm font-medium">{title}</h3><p className="mt-1 text-xs text-slate-500">{available ? 'PDF · 2024 edition' : 'Available on request'}</p></div></div>{available ? <a href="/documents/Disclosure-Document-2024.pdf" download className={button}>Download PDF <ArrowDownToLine aria-hidden className="size-4" /></a> : <Link href={`/contact-us?document=${encodeURIComponent(title)}`} className="text-xs font-medium text-[#8a6b28] underline underline-offset-4">Request document</Link>}</div>; })}</div></section>)}
    {!matches.length && <p className="py-10 text-slate-500">No documents match your search.</p>}<Callout title="Cannot find a document?" text="Tell us what you need and our team can help you find the right version." />
  </>;
}
