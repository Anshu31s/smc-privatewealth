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
    <div className="history-page [background:#f7f9fb] [color:#092b43] [&_main]:[font-family:inherit] [&_a:focus-visible]:[outline:2px_solid_#b49a5b] [&_a:focus-visible]:[outline-offset:5px]">
      <Navbar />
      <main>
        <section className="history-hero [background:white] [&_h1]:[font-size:clamp(36px,_3.7vw,_48px)] [&_h1]:[line-height:1.05] [&_h1]:[letter-spacing:-.025em] [&_h1]:[font-weight:700] [&_h1]:[margin:19px_0] [&_h1_>_span]:[color:#a17f36] max-[900px]:[&_h1]:[font-size:39px] max-[640px]:[&_h1]:[font-size:36px]">
          <div className="history-hero-inner [max-width:1240px] [margin:auto] [padding:26px_32px_0] max-[640px]:[padding:20px_22px_0]">
            <nav className="history-crumbs [display:flex] [gap:12px] [font-size:12px] [color:#70808d] [&_span:last-child]:[color:#092b43] [&_span:last-child]:[font-weight:600]" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/about-us">About us</Link><span>/</span><span aria-current="page">History</span>
            </nav>
            <div className="history-hero-grid [display:grid] [grid-template-columns:1.1fr_1fr] [align-items:center] [gap:64px] [padding:40px_0_38px] max-[900px]:[gap:30px] max-[640px]:[grid-template-columns:1fr] max-[640px]:[padding:30px_0_25px] max-[640px]:[gap:27px]">
              <div className="history-hero-copy">
                <p className="history-eyebrow [display:flex] [align-items:center] [gap:10px] [font-size:11px] [font-weight:600] [letter-spacing:.22em] [color:#947229] [&::before]:[content:''] [&::before]:[width:22px] [&::before]:[height:2px] [&::before]:[background:#b49753]">OUR HISTORY · THE SMC GROUP</p>
                <h1>A legacy of trust.<br /><span>Since 1990.</span></h1>
                <p className="history-hero-description [max-width:455px] [color:#5c6c79] [font-size:15px] [line-height:28px] max-[640px]:[font-size:15px]">From our first step in 1990 to a diversified financial services group. A journey shaped by ambition, enduring relationships and a belief in new possibilities.</p>
                <a className="history-explore [display:inline-flex] [align-items:center] [gap:24px] [margin-top:25px] [background:#092b43] [color:white] [padding:13px_19px] [border-radius:5px] [font-size:12px] [font-weight:600] [&_>_span]:[display:flex] [&:hover]:[background:#164663]" href="#journey">Explore our journey <span><ArrowDown size={17} /></span></a>
              </div>
              <div className="history-hero-visual [height:325px] [position:relative] [overflow:hidden] [border-radius:9px] [background:#092b43] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[background:linear-gradient(0deg,_#062438e6,_transparent_65%)] max-[900px]:[height:310px] max-[640px]:[height:225px]">
                <Image src="/images/home-slider1.jpg" alt="Growing plants against a city skyline, representing long-term growth" fill sizes="(max-width: 640px) 100vw, 45vw" preload className="history-hero-image [object-fit:cover] [object-position:58%_center]" />
                <div className="history-image-caption [position:absolute] [z-index:1] [bottom:24px] [left:27px] [color:white] [&_>_span]:[font-size:9px] [&_>_span]:[letter-spacing:.18em] [&_>_span]:[color:#e6cb8b] [&_>_span]:[font-weight:700] [&_strong]:[display:block] [&_strong]:[font-size:49px] [&_strong]:[font-weight:700] [&_strong]:[letter-spacing:-.03em] [&_strong]:[line-height:1.2] [&_strong]:[margin-top:6px] [&_p]:[font-size:11px] [&_p]:[color:#dce5ec] [&_p]:[margin-top:5px] max-[640px]:[left:20px] max-[640px]:[bottom:18px] max-[640px]:[&_strong]:[font-size:38px]"><span>OUR FOUNDATION</span><strong>1990</strong><p>One vision. A world of possibilities.</p></div>
              </div>
            </div>
            <div className="history-principles [display:grid] [grid-template-columns:repeat(3,_1fr)] [border-top:1px_solid_#e6eaf0] [padding:23px_0] [&_>_div]:[display:flex] [&_>_div]:[justify-content:center] [&_>_div]:[align-items:center] [&_>_div]:[gap:13px] [&_>_div]:[border-left:1px_solid_#e6eaf0] [&_>_div:first-child]:[justify-content:flex-start] [&_>_div:first-child]:[border-left:0] [&_>_div:last-child]:[justify-content:flex-end] [&_svg]:[color:#a17f36] [&_strong]:[display:block] [&_strong]:[font-size:12px] [&_strong]:[font-weight:700] [&_small]:[display:block] [&_small]:[font-size:10px] [&_small]:[color:#75838f] [&_small]:[margin-top:4px] max-[640px]:[padding:18px_0] max-[640px]:[gap:10px] max-[640px]:[&_>_div]:[display:block] max-[640px]:[&_>_div]:[text-align:center] max-[640px]:[&_>_div]:[padding-left:5px] max-[640px]:[&_svg]:[width:18px] max-[640px]:[&_svg]:[margin:0_auto_8px] max-[640px]:[&_strong]:[font-size:10px] max-[640px]:[&_small]:[font-size:8px] max-[640px]:[&_small]:[line-height:1.5]">
              <div><Landmark size={21} strokeWidth={1.4} /><span><strong>Rooted in 1990</strong><small>A lasting foundation</small></span></div>
              <div><TrendingUp size={21} strokeWidth={1.4} /><span><strong>Always evolving</strong><small>Broadening our expertise</small></span></div>
              <div><Globe2 size={21} strokeWidth={1.4} /><span><strong>Beyond boundaries</strong><small>India & abroad</small></span></div>
            </div>
          </div>
        </section>

        <nav className="history-chapters [max-width:1176px] [margin:24px_auto_0] [display:flex] [align-items:center] [justify-content:space-between] [gap:20px] [border:1px_solid_#e0e6eb] [border-radius:7px] [background:white] [padding:19px_25px] [&_>_span]:[font-size:9px] [&_>_span]:[font-weight:700] [&_>_span]:[color:#7d8a96] [&_>_span]:[letter-spacing:.12em] [&_a]:[font-size:13px] [&_a]:[font-weight:700] [&_small]:[font-size:10px] [&_small]:[font-weight:400] [&_small]:[color:#73808b] [&_small]:[margin-left:12px] [&_a:hover]:[color:#9b772c] max-[1240px]:[margin-left:32px] max-[1240px]:[margin-right:32px] max-[900px]:[&_small]:[display:block] max-[900px]:[&_small]:[margin:5px_0_0] max-[640px]:[margin-left:22px] max-[640px]:[margin-right:22px] max-[640px]:[gap:12px] max-[640px]:[padding:17px_13px] max-[640px]:[margin-top:18px] max-[640px]:[&_>_span]:[display:none] max-[640px]:[&_>_svg]:[display:none] max-[640px]:[&_a]:[font-size:11px] max-[640px]:[&_small]:[font-size:9px]" aria-label="Timeline chapters">
          <span>THE CHAPTERS</span>
          <a href="#year-1990">1990–2000 <small>Foundations</small></a>
          <a href="#year-2003">2003–2008 <small>Expansion</small></a>
          <a href="#year-2010">2010–2017 <small>Diversification</small></a>
          <ArrowDown size={17} aria-hidden="true" />
        </nav>

        <section id="journey" className="history-journey [max-width:1100px] [margin:auto] [padding:62px_0] [scroll-margin-top:90px] max-[1240px]:[margin-left:50px] max-[1240px]:[margin-right:50px] max-[640px]:[margin:0_22px] max-[640px]:[padding:40px_0]" aria-labelledby="journey-title">
          <div className="history-section-intro [display:grid] [grid-template-columns:1.2fr_1fr] [align-items:end] [gap:55px] [padding-bottom:43px] [&_h2]:[font-size:32px] [&_h2]:[line-height:1.18] [&_h2]:[letter-spacing:-.025em] [&_h2]:[font-weight:700] [&_h2]:[margin-top:14px] [&_h2]:[max-width:370px] [&_>_p]:[font-size:13px] [&_>_p]:[line-height:1.85] [&_>_p]:[color:#637481] max-[900px]:[gap:30px] max-[640px]:[display:block] max-[640px]:[padding-bottom:30px] max-[640px]:[&_h2]:[font-size:29px] max-[640px]:[&_>_p]:[font-size:12px] max-[640px]:[&_>_p]:[margin-top:17px]">
            <div><p className="history-eyebrow [display:flex] [align-items:center] [gap:10px] [font-size:11px] [font-weight:600] [letter-spacing:.22em] [color:#947229] [&::before]:[content:''] [&::before]:[width:22px] [&::before]:[height:2px] [&::before]:[background:#b49753]">OUR JOURNEY</p><h2 id="journey-title">Milestones that shaped us.</h2></div>
            <p>What began with a membership of the Delhi Stock Exchange grew into a world of investment solutions. Discover the milestones that shaped SMC.</p>
          </div>
          <HistoryTimeline className="history-timeline [position:relative] [list-style:none] [margin:0] [padding:0] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[width:2px] [&::before]:[left:calc(50%_-_1px)] [&::before]:[top:0] [&::before]:[bottom:0] [&::before]:[background:#dce3e9] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[width:2px] [&::after]:[left:calc(50%_-_1px)] [&::after]:[top:0] [&::after]:[bottom:0] [&::after]:[background:#b49a5b] [&::after]:[transform:scaleY(var(--timeline-progress,_0))] [&::after]:[transform-origin:top] [&::after]:[pointer-events:none] [&_>_li]:[z-index:1] max-[640px]:[&::before]:[left:5px] max-[640px]:[&::after]:[left:5px]">
            {MILESTONES.map((milestone, i) => (
              <HistoryMilestone key={milestone.year} id={`year-${milestone.year}`} className={`${"history-milestone [position:relative] [display:grid] [grid-template-columns:1fr_1fr] [column-gap:74px] [align-items:start] [padding-bottom:28px] [scroll-margin-top:100px] [&:nth-child(even)_.history-year-label]:[grid-column:2] [&:nth-child(even)_.history-year-label]:[grid-row:1] [&:nth-child(even)_.history-year-label]:[text-align:left] [&:nth-child(even)_.history-card]:[grid-column:1] [&:nth-child(even)_.history-card]:[grid-row:1] [&:nth-child(even)_.history-card::before]:[right:-33px] [&:nth-child(even)_.history-card::before]:[left:auto] [&[data-active=\"true\"]_.history-year-label_>_span]:[color:#a17f36] [&[data-active=\"true\"]_.history-year-label_small]:[color:#947229] [&[data-active=\"true\"]_.history-card]:[border-color:#b49a5b] [&[data-active=\"true\"]_.history-card]:[background:#fbf6e9] [&[data-active=\"true\"]_.history-card]:[color:#092b43] [&[data-active=\"true\"]_.history-card]:[box-shadow:0_5px_24px_#a17f361a,_inset_0_0_0_1px_#b49a5b] [&[data-active=\"true\"]_.history-card_h3]:[color:#89651f] [&[data-active=\"true\"]_.history-card_li_p_>_span]:[color:#5c6c79] [&[data-active=\"true\"]_.history-card-number]:[background:#b49a5b] [&[data-active=\"true\"]_.history-card-number]:[color:#fff] [&[data-active=\"true\"]_.history-node]:[background:#a17f36] [&[data-active=\"true\"]_.history-node]:[box-shadow:0_0_0_1px_#a17f36,_0_0_0_6px_#b49a5b22] [&[data-active=\"true\"]_.history-card::before]:[background:#b49a5b] [&[data-active=\"true\"]_.history-wealth-note]:[border-color:#d7c58f] [&[data-active=\"true\"]_.history-wealth-note]:[color:#89651f] max-[900px]:[column-gap:50px] max-[900px]:[&:nth-child(even)_.history-card::before]:[right:-21px] max-[640px]:[display:flex] max-[640px]:[flex-direction:column] max-[640px]:[padding-left:28px] max-[640px]:[padding-bottom:25px] max-[640px]:[gap:14px] max-[640px]:[&:nth-child(even)_.history-year-label]:[text-align:left] max-[640px]:[&:nth-child(even)_.history-year-label]:[padding:0] max-[640px]:[&:nth-child(even)_.history-year-label]:[display:flex] max-[640px]:[&:nth-child(even)_.history-year-label]:[align-items:center] max-[640px]:[&:nth-child(even)_.history-year-label]:[gap:13px]"} ${milestone.year === "2008" ? "history-featured [&_.history-card]:[background:#092b43] [&_.history-card]:[border-color:#092b43] [&_.history-card]:[color:white] [&_.history-card]:[border-top:3px_solid_#b49a5b] [&_.history-card-number]:[background:#ffffff12] [&_.history-card-number]:[color:#e6cb8b] [&_.history-card_li_p_>_span]:[color:#c2ced7] [&_.history-year-label_>_span]:[color:#092b43]" : ""}`}>
                <div className="history-year-label [text-align:right] [padding-top:23px] [&_>_span]:[display:block] [&_>_span]:[font-size:42px] [&_>_span]:[font-weight:700] [&_>_span]:[letter-spacing:-.025em] [&_>_span]:[line-height:1] [&_>_span]:[color:#092b43] [&_>_span]:[font-variant-numeric:tabular-nums] [&_small]:[display:block] [&_small]:[font-size:8px] [&_small]:[font-weight:600] [&_small]:[letter-spacing:.1em] [&_small]:[color:#81909a] [&_small]:[margin-top:10px] [&_>_span]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] [&_small]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:[&_>_span]:[transition:none] motion-reduce:[&_small]:[transition:none] max-[640px]:[text-align:left] max-[640px]:[padding:0] max-[640px]:[display:flex] max-[640px]:[align-items:center] max-[640px]:[gap:13px] max-[640px]:[&_>_span]:[font-size:33px] max-[640px]:[&_small]:[font-size:7px] max-[640px]:[&_small]:[margin:0]"><span>{milestone.year}</span><small>{i === 0 ? "THE BEGINNING" : i === 7 ? "A NEW CHAPTER" : `MILESTONE ${String(i + 1).padStart(2, "0")}`}</small></div>
                <span className="history-node [position:absolute] [top:37px] [left:calc(50%_-_6px)] [width:12px] [height:12px] [border-radius:50%] [background:#b49a5b] [border:3px_solid_#f7f9fb] [box-shadow:0_0_0_1px_#b49a5b] [transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:[transition:none] max-[640px]:[top:11px] max-[640px]:[left:0]" aria-hidden="true" />
                <div className="history-card [background:white] [border:1px_solid_#e2e7ec] [border-radius:8px] [padding:25px_27px] [position:relative] [box-shadow:0_3px_12px_#092b4304] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[height:2px] [&::before]:[width:32px] [&::before]:[left:-33px] [&::before]:[top:42px] [&::before]:[background:#dce3e9] [&_h3]:[font-size:20px] [&_h3]:[font-weight:700] [&_h3]:[line-height:1.25] [&_h3]:[letter-spacing:-.025em] [&_h3]:[padding-bottom:18px] [&_ul]:[display:grid] [&_ul]:[gap:14px] [&_li]:[display:flex] [&_li]:[gap:10px] [&_li_strong]:[display:block] [&_li_strong]:[font-size:12px] [&_li_strong]:[font-weight:700] [&_li_strong]:[line-height:1.6] [&_li_p_>_span]:[display:block] [&_li_p_>_span]:[font-size:12px] [&_li_p_>_span]:[line-height:1.75] [&_li_p_>_span]:[color:#657582] [&_li_p_>_span]:[margin-top:2px] [transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] [&_h3]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] [&::before]:[transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:[transition:none] motion-reduce:[&_h3]:[transition:none] motion-reduce:[&::before]:[transition:none] max-[900px]:[padding:23px] max-[900px]:[&::before]:[width:20px] max-[900px]:[&::before]:[left:-21px] max-[640px]:[width:100%] max-[640px]:[padding:21px] max-[640px]:[&::before]:[display:none] max-[640px]:[&_h3]:[font-size:19px]">
                  <span className="history-card-number [font-size:10px] [font-weight:700] [letter-spacing:.06em] [color:#9b7a35] [display:inline-block] [margin-bottom:13px] [background:#f5f0e4] [border-radius:4px] [padding:5px_8px] [transition:color_.25s_ease,_background-color_.25s_ease,_border-color_.25s_ease,_box-shadow_.25s_ease] motion-reduce:[transition:none]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{TITLES[i]}</h3>
                  <ul>{milestone.items.map((item) => {
                    const [label, ...description] = item.split(" — ");
                    return <li key={item}><span className="history-item-mark [flex-shrink:0] [width:4px] [height:4px] [border-radius:1px] [margin-top:7px] [background:#b49a5b]" aria-hidden="true" /><p><strong>{label}</strong>{description.length > 0 && <span>{description.join(" — ")}</span>}</p></li>;
                  })}</ul>
                  {milestone.year === "2008" && <span className="history-wealth-note [display:block] [border-top:1px_solid_#ffffff26] [padding-top:16px] [margin-top:21px] [font-size:8px] [font-weight:700] [letter-spacing:.08em] [color:#e6cb8b] [line-height:1.7]">THE WEALTH MANAGEMENT CHAPTER BEGINS</span>}
                </div>
              </HistoryMilestone>
            ))}
          </HistoryTimeline>
          <div className="history-continues [display:flex] [flex-direction:column] [align-items:center] [padding-top:6px] [&_>_span]:[width:9px] [&_>_span]:[height:9px] [&_>_span]:[border-radius:50%] [&_>_span]:[background:#b49a5b] [&_>_span]:[margin-bottom:18px] [&_p]:[font-size:20px] [&_p]:[font-weight:700] [&_p]:[letter-spacing:-.025em] [&_small]:[font-size:11px] [&_small]:[color:#71818d] [&_small]:[margin-top:8px]"><span /><p>The journey continues</p><small>Building wealth. Enriching lives.</small></div>
        </section>

        <section className="history-next-chapter [max-width:1176px] [margin:0_auto_65px] [background:#092b43] [border-radius:9px] [padding:40px_45px] [display:grid] [grid-template-columns:1fr_1fr] [gap:60px] [align-items:center] [color:white] [&_.history-eyebrow]:[color:#dfc78f] [&_h2]:[font-size:33px] [&_h2]:[line-height:1.15] [&_h2]:[font-weight:700] [&_h2]:[letter-spacing:-.025em] [&_h2]:[margin-top:17px] [&_>_div_>_p:not(.history-eyebrow)]:[font-size:13px] [&_>_div_>_p:not(.history-eyebrow)]:[line-height:1.9] [&_>_div_>_p:not(.history-eyebrow)]:[color:#c4d1da] [&_>_div_>_p:not(.history-eyebrow)]:[max-width:360px] [&_a]:[display:inline-flex] [&_a]:[align-items:center] [&_a]:[gap:24px] [&_a]:[margin-top:20px] [&_a]:[background:#dfc78f] [&_a]:[color:#092b43] [&_a]:[font-size:12px] [&_a]:[font-weight:700] [&_a]:[padding:13px_18px] [&_a]:[border-radius:4px] max-[1240px]:[margin-left:32px] max-[1240px]:[margin-right:32px] max-[640px]:[margin-left:22px] max-[640px]:[margin-right:22px] max-[640px]:[grid-template-columns:1fr] max-[640px]:[gap:22px] max-[640px]:[padding:28px_24px] max-[640px]:[margin-bottom:40px] max-[640px]:[&_h2]:[font-size:29px]">
          <div><p className="history-eyebrow [display:flex] [align-items:center] [gap:10px] [font-size:11px] [font-weight:600] [letter-spacing:.22em] [color:#947229] [&::before]:[content:''] [&::before]:[width:22px] [&::before]:[height:2px] [&::before]:[background:#b49753]">LOOKING AHEAD, TOGETHER</p><h2>Let’s build the<br />next chapter.</h2></div>
          <div><p>Our story is built around the people we serve. Let’s talk about what comes next for you.</p><Link href="/contact-us">Start a conversation <ArrowUpRight size={19} /></Link></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
