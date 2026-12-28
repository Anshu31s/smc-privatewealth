import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Landmark, TrendingUp, Globe2 } from "lucide-react";
import { HistoryTimeline, HistoryMilestone } from "@/components/history-timeline";

export const metadata = {
  title: "History — SMC Private Wealth",
  description: "Milestones in the SMC journey, from 1990 to today.",
};

const MILESTONES: { year: string; items: string[] }[] = [
  { year: "1990", items: ["Founders — Mr. Subhash C. Aggarwal & Mr. Mahesh C. Gupta took the membership of DSE"] },
  {
    year: "1995",
    items: [
      "Equity brokerage — trading platform for equities",
      "Arbitrage — proprietary & client funds monetizing market mispricings",
    ],
  },
  {
    year: "2000",
    items: [
      "Depository Participant services",
      "F&O trading & clearing — futures and options segment",
    ],
  },
  { year: "2003", items: ["Commodity brokerage — trading platforms for commodities"] },
  { year: "2005", items: ["Research services — fundamental & technical research in equity & commodities"] },
  {
    year: "2006",
    items: [
      "Distribution of financial products — IPOs & mutual funds",
      "Insurance distribution — life and general insurance",
    ],
  },
  {
    year: "2007",
    items: ["NRI business — trading and advisory services", "Institutional desk — trading and advisory services"],
  },
  {
    year: "2008",
    items: [
      "Online trading — equities, derivatives & commodities",
      "Wealth management — client-based portfolio & wealth management",
      "Investment banking — fund raising via IPO, debt & PE",
      "Currency brokerage & NBFC — margin funding & IPO financing",
    ],
  },
  { year: "2010", items: ["Corporate hedging desk — currency & commodity hedging"] },
  { year: "2014", items: ["Real estate advisory — broking, mortgage and loan advisory"] },
  {
    year: "2016",
    items: [
      "National Pension System — POP for NPS",
      "SMC Global — stock broker & clearing member on India International Exchange derivatives",
    ],
  },
  { year: "2017", items: ["SMC Insurance POS — IRDA-approved distribution partner for general & life insurance"] },
];

const TITLES = [
  "The first chapter", "Building market access", "A broader foundation",
  "New markets. New possibilities.", "Knowledge at the core", "More ways to invest",
  "Expanding our reach", "A defining year", "Managing a world of risk",
  "Beyond financial markets", "Investing in tomorrow", "Protection within reach",
];

export default function HistoryPage() {
  return (
    <div className="history-page bg-[#f7f9fb] text-[#092b43] [&_main]:font-[inherit] [&_a:focus-visible]:[outline:2px_solid_#b49a5b] [&_a:focus-visible]:outline-offset-[5px]">
      <Navbar />
      <main>
        <section className="history-hero bg-[white] [&_h1]:text-[clamp(36px,_3.7vw,_48px)] [&_h1]:leading-[1.05] [&_h1]:tracking-[-.025em] [&_h1]:font-bold [&_h1]:m-[19px_0] [&_h1_>_span]:text-[#a17f36] max-[900px]:[&_h1]:text-[39px] max-[640px]:[&_h1]:text-[36px]">
          <div className="history-hero-inner max-w-[1240px] m-[auto] p-[26px_32px_0] max-[640px]:p-[20px_22px_0]">
            <nav className="history-crumbs flex gap-[12px] text-[12px] text-[#70808d] [&_span:last-child]:text-[#092b43] [&_span:last-child]:font-semibold" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/about-us">About us</Link><span>/</span><span aria-current="page">History</span>
            </nav>
            <div className="history-hero-grid grid grid-cols-[1.1fr_1fr] items-center gap-[64px] p-[40px_0_38px] max-[900px]:gap-[30px] max-[640px]:grid-cols-[1fr] max-[640px]:p-[30px_0_25px] max-[640px]:gap-[27px]">
              <div className="history-hero-copy">
                <p className="history-eyebrow flex items-center gap-[10px] text-[11px] font-semibold tracking-[.22em] text-[#947229] [&::before]:[content:''] [&::before]:w-[22px] [&::before]:h-[2px] [&::before]:bg-[#b49753]">OUR HISTORY · THE SMC GROUP</p>
                <h1>A legacy of trust.<br /><span>Since 1990.</span></h1>
                <p className="history-hero-description max-w-[455px] text-[#5c6c79] text-[15px] leading-[28px] max-[640px]:text-[15px]">From our first step in 1990 to a diversified financial services group. A journey shaped by ambition, enduring relationships and a belief in new possibilities.</p>
                <a className="history-explore inline-flex items-center gap-[24px] mt-[25px] bg-[#092b43] text-[white] p-[13px_19px] rounded-[5px] text-[12px] font-semibold [&_>_span]:flex [&:hover]:bg-[#164663]" href="#journey">Explore our journey <span><ArrowDown size={17} /></span></a>
              </div>
              <div className="history-hero-visual h-[325px] relative overflow-hidden rounded-[9px] bg-[#092b43] [&::after]:[content:''] [&::after]:absolute [&::after]:inset-[0] [&::after]:bg-[linear-gradient(0deg,_#062438e6,_transparent_65%)] max-[900px]:h-[310px] max-[640px]:h-[225px]">
                <Image src="/images/home-slider1.jpg" alt="Growing plants against a city skyline, representing long-term growth" fill sizes="(max-width: 640px) 100vw, 45vw" preload className="history-hero-image object-cover [object-position:58%_center]" />
                <div className="history-image-caption absolute z-[1] bottom-[24px] left-[27px] text-[white] [&_>_span]:text-[9px] [&_>_span]:tracking-[.18em] [&_>_span]:text-[#e6cb8b] [&_>_span]:font-bold [&_strong]:block [&_strong]:text-[49px] [&_strong]:font-bold [&_strong]:tracking-[-.03em] [&_strong]:leading-[1.2] [&_strong]:mt-[6px] [&_p]:text-[11px] [&_p]:text-[#dce5ec] [&_p]:mt-[5px] max-[640px]:left-[20px] max-[640px]:bottom-[18px] max-[640px]:[&_strong]:text-[38px]"><span>OUR FOUNDATION</span><strong>1990</strong><p>One vision. A world of possibilities.</p></div>
              </div>
            </div>
            <div className="history-principles grid grid-cols-[repeat(3,_1fr)] [border-top:1px_solid_#e6eaf0] p-[23px_0] [&_>_div]:flex [&_>_div]:justify-center [&_>_div]:items-center [&_>_div]:gap-[13px] [&_>_div]:[border-left:1px_solid_#e6eaf0] [&_>_div:first-child]:justify-start [&_>_div:first-child]:[border-left:0] [&_>_div:last-child]:justify-end [&_svg]:text-[#a17f36] [&_strong]:block [&_strong]:text-[12px] [&_strong]:font-bold [&_small]:block [&_small]:text-[10px] [&_small]:text-[#75838f] [&_small]:mt-[4px] max-[640px]:p-[18px_0] max-[640px]:gap-[10px] max-[640px]:[&_>_div]:block max-[640px]:[&_>_div]:text-center max-[640px]:[&_>_div]:pl-[5px] max-[640px]:[&_svg]:w-[18px] max-[640px]:[&_svg]:m-[0_auto_8px] max-[640px]:[&_strong]:text-[10px] max-[640px]:[&_small]:text-[8px] max-[640px]:[&_small]:leading-[1.5]">
              <div><Landmark size={21} strokeWidth={1.4} /><span><strong>Rooted in 1990</strong><small>A lasting foundation</small></span></div>
              <div><TrendingUp size={21} strokeWidth={1.4} /><span><strong>Always evolving</strong><small>Broadening our expertise</small></span></div>
              <div><Globe2 size={21} strokeWidth={1.4} /><span><strong>Beyond boundaries</strong><small>India & abroad</small></span></div>
            </div>
          </div>
        </section>

        <nav className="history-chapters max-w-[1176px] m-[24px_auto_0] flex items-center justify-between gap-[20px] [border:1px_solid_#e0e6eb] rounded-[7px] bg-[white] p-[19px_25px] [&_>_span]:text-[9px] [&_>_span]:font-bold [&_>_span]:text-[#7d8a96] [&_>_span]:tracking-[.12em] [&_a]:text-[13px] [&_a]:font-bold [&_small]:text-[10px] [&_small]:font-normal [&_small]:text-[#73808b] [&_small]:ml-[12px] [&_a:hover]:text-[#9b772c] max-[1240px]:ml-[32px] max-[1240px]:mr-[32px] max-[900px]:[&_small]:block max-[900px]:[&_small]:m-[5px_0_0] max-[640px]:ml-[22px] max-[640px]:mr-[22px] max-[640px]:gap-[12px] max-[640px]:p-[17px_13px] max-[640px]:mt-[18px] max-[640px]:[&_>_span]:hidden max-[640px]:[&_>_svg]:hidden max-[640px]:[&_a]:text-[11px] max-[640px]:[&_small]:text-[9px]" aria-label="Timeline chapters">
          <span>THE CHAPTERS</span>
          <a href="#year-1990">1990–2000 <small>Foundations</small></a>
          <a href="#year-2003">2003–2008 <small>Expansion</small></a>
          <a href="#year-2010">2010–2017 <small>Diversification</small></a>
          <ArrowDown size={17} aria-hidden="true" />
        </nav>

        <section id="journey" className="history-journey max-w-[1100px] m-[auto] p-[62px_0] scroll-mt-[90px] max-[1240px]:ml-[50px] max-[1240px]:mr-[50px] max-[640px]:m-[0_22px] max-[640px]:p-[40px_0]" aria-labelledby="journey-title">
          <div className="history-section-intro grid grid-cols-[1.2fr_1fr] items-end gap-[55px] pb-[43px] [&_h2]:text-[32px] [&_h2]:leading-[1.18] [&_h2]:tracking-[-.025em] [&_h2]:font-bold [&_h2]:mt-[14px] [&_h2]:max-w-[370px] [&_>_p]:text-[13px] [&_>_p]:leading-[1.85] [&_>_p]:text-[#637481] max-[900px]:gap-[30px] max-[640px]:block max-[640px]:pb-[30px] max-[640px]:[&_h2]:text-[29px] max-[640px]:[&_>_p]:text-[12px] max-[640px]:[&_>_p]:mt-[17px]">
            <div><p className="history-eyebrow flex items-center gap-[10px] text-[11px] font-semibold tracking-[.22em] text-[#947229] [&::before]:[content:''] [&::before]:w-[22px] [&::before]:h-[2px] [&::before]:bg-[#b49753]">OUR JOURNEY</p><h2 id="journey-title">Milestones that shaped us.</h2></div>
            <p>What began with a membership of the Delhi Stock Exchange grew into a world of investment solutions. Discover the milestones that shaped SMC.</p>
          </div>
          <HistoryTimeline className="history-timeline relative list-none m-[0] p-[0] [&::before]:[content:''] [&::before]:absolute [&::before]:w-[2px] [&::before]:left-[calc(50%_-_1px)] [&::before]:top-[0] [&::before]:bottom-[0] [&::before]:bg-[#dce3e9] [&::after]:[content:''] [&::after]:absolute [&::after]:w-[2px] [&::after]:left-[calc(50%_-_1px)] [&::after]:top-[0] [&::after]:bottom-[0] [&::after]:bg-[#b49a5b] [&::after]:transform-[scaleY(var(--timeline-progress,_0))] [&::after]:origin-[top] [&::after]:pointer-events-none [&_>_li]:z-[1] max-[640px]:[&::before]:left-[5px] max-[640px]:[&::after]:left-[5px]">
            {MILESTONES.map((milestone, i) => (
              <HistoryMilestone key={milestone.year} id={`year-${milestone.year}`} className={`${"history-milestone relative grid grid-cols-[1fr_1fr] gap-x-[74px] items-start pb-[28px] scroll-mt-[100px] [&:nth-child(even)_.history-year-label]:col-[2] [&:nth-child(even)_.history-year-label]:row-[1] [&:nth-child(even)_.history-year-label]:text-left [&:nth-child(even)_.history-card]:col-[1] [&:nth-child(even)_.history-card]:row-[1] [&:nth-child(even)_.history-card::before]:right-[-33px] [&:nth-child(even)_.history-card::before]:left-[auto] [&[data-active=true]_.history-year-label_>_span]:text-[#a17f36] [&[data-active=true]_.history-year-label_small]:text-[#947229] [&[data-active=true]_.history-card]:border-[#b49a5b] [&[data-active=true]_.history-card]:bg-[#fbf6e9] [&[data-active=true]_.history-card]:text-[#092b43] [&[data-active=true]_.history-card]:shadow-[0_5px_24px_#a17f361a,_inset_0_0_0_1px_#b49a5b] [&[data-active=true]_.history-card_h3]:text-[#89651f] [&[data-active=true]_.history-card_li_p_>_span]:text-[#5c6c79] [&[data-active=true]_.history-card-number]:bg-[#b49a5b] [&[data-active=true]_.history-card-number]:text-[#fff] [&[data-active=true]_.history-node]:bg-[#a17f36] [&[data-active=true]_.history-node]:shadow-[0_0_0_1px_#a17f36,_0_0_0_6px_#b49a5b22] [&[data-active=true]_.history-card::before]:bg-[#b49a5b] [&[data-active=true]_.history-wealth-note]:border-[#d7c58f] [&[data-active=true]_.history-wealth-note]:text-[#89651f] max-[900px]:gap-x-[50px] max-[900px]:[&:nth-child(even)_.history-card::before]:right-[-21px] max-[640px]:flex max-[640px]:flex-col max-[640px]:pl-[28px] max-[640px]:pb-[25px] max-[640px]:gap-[14px] max-[640px]:[&:nth-child(even)_.history-year-label]:text-left max-[640px]:[&:nth-child(even)_.history-year-label]:p-[0] max-[640px]:[&:nth-child(even)_.history-year-label]:flex max-[640px]:[&:nth-child(even)_.history-year-label]:items-center max-[640px]:[&:nth-child(even)_.history-year-label]:gap-[13px]"} ${milestone.year === "2008" ? "history-featured [&_.history-card]:bg-[#092b43] [&_.history-card]:border-[#092b43] [&_.history-card]:text-[white] [&_.history-card]:[border-top:3px_solid_#b49a5b] [&_.history-card-number]:bg-[#ffffff12] [&_.history-card-number]:text-[#e6cb8b] [&_.history-card_li_p_>_span]:text-[#c2ced7] [&_.history-year-label_>_span]:text-[#092b43]" : ""}`}>
                <div className="history-year-label text-right pt-[23px] [&_>_span]:block [&_>_span]:text-[42px] [&_>_span]:font-bold [&_>_span]:tracking-[-.025em] [&_>_span]:leading-[1] [&_>_span]:text-[#092b43] [&_>_span]:tabular-nums [&_small]:block [&_small]:text-[8px] [&_small]:font-semibold [&_small]:tracking-[.1em] [&_small]:text-[#81909a] [&_small]:mt-[10px] [&_>_span]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] [&_small]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:[&_>_span]:transition-none motion-reduce:[&_small]:transition-none max-[640px]:text-left max-[640px]:p-[0] max-[640px]:flex max-[640px]:items-center max-[640px]:gap-[13px] max-[640px]:[&_>_span]:text-[33px] max-[640px]:[&_small]:text-[7px] max-[640px]:[&_small]:m-[0]"><span>{milestone.year}</span><small>{i === 0 ? "THE BEGINNING" : i === 7 ? "A NEW CHAPTER" : `MILESTONE ${String(i + 1).padStart(2, "0")}`}</small></div>
                <span className="history-node absolute top-[37px] left-[calc(50%_-_6px)] w-[12px] h-[12px] rounded-[50%] bg-[#b49a5b] [border:3px_solid_#f7f9fb] shadow-[0_0_0_1px_#b49a5b] [transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:transition-none max-[640px]:top-[11px] max-[640px]:left-[0]" aria-hidden="true" />
                <div className="history-card bg-[white] [border:1px_solid_#e2e7ec] rounded-[8px] p-[25px_27px] relative shadow-[0_3px_12px_#092b4304] [&::before]:[content:''] [&::before]:absolute [&::before]:h-[2px] [&::before]:w-[32px] [&::before]:left-[-33px] [&::before]:top-[42px] [&::before]:bg-[#dce3e9] [&_h3]:text-[20px] [&_h3]:font-bold [&_h3]:leading-[1.25] [&_h3]:tracking-[-.025em] [&_h3]:pb-[18px] [&_ul]:grid [&_ul]:gap-[14px] [&_li]:flex [&_li]:gap-[10px] [&_li_strong]:block [&_li_strong]:text-[12px] [&_li_strong]:font-bold [&_li_strong]:leading-[1.6] [&_li_p_>_span]:block [&_li_p_>_span]:text-[12px] [&_li_p_>_span]:leading-[1.75] [&_li_p_>_span]:text-[#657582] [&_li_p_>_span]:mt-[2px] [transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] [&_h3]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] [&::before]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:transition-none motion-reduce:[&_h3]:transition-none motion-reduce:[&::before]:transition-none max-[900px]:p-[23px] max-[900px]:[&::before]:w-[20px] max-[900px]:[&::before]:left-[-21px] max-[640px]:w-[100%] max-[640px]:p-[21px] max-[640px]:[&::before]:hidden max-[640px]:[&_h3]:text-[19px]">
                  <span className="history-card-number text-[10px] font-bold tracking-[.06em] text-[#9b7a35] inline-block mb-[13px] bg-[#f5f0e4] rounded-[4px] p-[5px_8px] [transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:transition-none" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{TITLES[i]}</h3>
                  <ul>{milestone.items.map((item) => {
                    const [label, ...description] = item.split(" — ");
                    return <li key={item}><span className="history-item-mark shrink-0 w-[4px] h-[4px] rounded-[1px] mt-[7px] bg-[#b49a5b]" aria-hidden="true" /><p><strong>{label}</strong>{description.length > 0 && <span>{description.join(" — ")}</span>}</p></li>;
                  })}</ul>
                  {milestone.year === "2008" && <span className="history-wealth-note block [border-top:1px_solid_#ffffff26] pt-[16px] mt-[21px] text-[8px] font-bold tracking-[.08em] text-[#e6cb8b] leading-[1.7]">THE WEALTH MANAGEMENT CHAPTER BEGINS</span>}
                </div>
              </HistoryMilestone>
            ))}
          </HistoryTimeline>
          <div className="history-continues flex flex-col items-center pt-[6px] [&_>_span]:w-[9px] [&_>_span]:h-[9px] [&_>_span]:rounded-[50%] [&_>_span]:bg-[#b49a5b] [&_>_span]:mb-[18px] [&_p]:text-[20px] [&_p]:font-bold [&_p]:tracking-[-.025em] [&_small]:text-[11px] [&_small]:text-[#71818d] [&_small]:mt-[8px]"><span /><p>The journey continues</p><small>Building wealth. Enriching lives.</small></div>
        </section>

        <section className="history-next-chapter max-w-[1176px] m-[0_auto_65px] bg-[#092b43] rounded-[9px] p-[40px_45px] grid grid-cols-[1fr_1fr] gap-[60px] items-center text-[white] [&_.history-eyebrow]:text-[#dfc78f] [&_h2]:text-[33px] [&_h2]:leading-[1.15] [&_h2]:font-bold [&_h2]:tracking-[-.025em] [&_h2]:mt-[17px] [&_>_div_>_p:not(.history-eyebrow)]:text-[13px] [&_>_div_>_p:not(.history-eyebrow)]:leading-[1.9] [&_>_div_>_p:not(.history-eyebrow)]:text-[#c4d1da] [&_>_div_>_p:not(.history-eyebrow)]:max-w-[360px] [&_a]:inline-flex [&_a]:items-center [&_a]:gap-[24px] [&_a]:mt-[20px] [&_a]:bg-[#dfc78f] [&_a]:text-[#092b43] [&_a]:text-[12px] [&_a]:font-bold [&_a]:p-[13px_18px] [&_a]:rounded-[4px] max-[1240px]:ml-[32px] max-[1240px]:mr-[32px] max-[640px]:ml-[22px] max-[640px]:mr-[22px] max-[640px]:grid-cols-[1fr] max-[640px]:gap-[22px] max-[640px]:p-[28px_24px] max-[640px]:mb-[40px] max-[640px]:[&_h2]:text-[29px]">
          <div><p className="history-eyebrow flex items-center gap-[10px] text-[11px] font-semibold tracking-[.22em] text-[#947229] [&::before]:[content:''] [&::before]:w-[22px] [&::before]:h-[2px] [&::before]:bg-[#b49753]">LOOKING AHEAD, TOGETHER</p><h2>Let’s build the<br />next chapter.</h2></div>
          <div><p>Our story is built around the people we serve. Let’s talk about what comes next for you.</p><Link href="/contact-us">Start a conversation <ArrowUpRight size={19} /></Link></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
