import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Landmark, TrendingUp, Globe2 } from "lucide-react";
import styles from "./history.module.css";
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
    <div className={styles.page}>
      <Navbar />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/about-us">About us</Link><span>/</span><span aria-current="page">History</span>
            </nav>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>OUR HISTORY · THE SMC GROUP</p>
                <h1>A legacy of trust.<br /><span>Since 1990.</span></h1>
                <p className={styles.heroDescription}>From our first step in 1990 to a diversified financial services group. A journey shaped by ambition, enduring relationships and a belief in new possibilities.</p>
                <a className={styles.explore} href="#journey">Explore our journey <span><ArrowDown size={17} /></span></a>
              </div>
              <div className={styles.heroVisual}>
                <Image src="/images/home-slider1.jpg" alt="Growing plants against a city skyline, representing long-term growth" fill sizes="(max-width: 640px) 100vw, 45vw" preload className={styles.heroImage} />
                <div className={styles.imageCaption}><span>OUR FOUNDATION</span><strong>1990</strong><p>One vision. A world of possibilities.</p></div>
              </div>
            </div>
            <div className={styles.principles}>
              <div><Landmark size={21} strokeWidth={1.4} /><span><strong>Rooted in 1990</strong><small>A lasting foundation</small></span></div>
              <div><TrendingUp size={21} strokeWidth={1.4} /><span><strong>Always evolving</strong><small>Broadening our expertise</small></span></div>
              <div><Globe2 size={21} strokeWidth={1.4} /><span><strong>Beyond boundaries</strong><small>India & abroad</small></span></div>
            </div>
          </div>
        </section>

        <nav className={styles.chapters} aria-label="Timeline chapters">
          <span>THE CHAPTERS</span>
          <a href="#year-1990">1990–2000 <small>Foundations</small></a>
          <a href="#year-2003">2003–2008 <small>Expansion</small></a>
          <a href="#year-2010">2010–2017 <small>Diversification</small></a>
          <ArrowDown size={17} aria-hidden="true" />
        </nav>

        <section id="journey" className={styles.journey} aria-labelledby="journey-title">
          <div className={styles.sectionIntro}>
            <div><p className={styles.eyebrow}>OUR JOURNEY</p><h2 id="journey-title">Milestones that shaped us.</h2></div>
            <p>What began with a membership of the Delhi Stock Exchange grew into a world of investment solutions. Discover the milestones that shaped SMC.</p>
          </div>
          <HistoryTimeline className={styles.timeline}>
            {MILESTONES.map((milestone, i) => (
              <HistoryMilestone key={milestone.year} id={`year-${milestone.year}`} className={`${styles.milestone} ${milestone.year === "2008" ? styles.featured : ""}`}>
                <div className={styles.yearLabel}><span>{milestone.year}</span><small>{i === 0 ? "THE BEGINNING" : i === 7 ? "A NEW CHAPTER" : `MILESTONE ${String(i + 1).padStart(2, "0")}`}</small></div>
                <span className={styles.node} aria-hidden="true" />
                <div className={styles.card}>
                  <span className={styles.cardNumber} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{TITLES[i]}</h3>
                  <ul>{milestone.items.map((item) => {
                    const [label, ...description] = item.split(" — ");
                    return <li key={item}><span className={styles.itemMark} aria-hidden="true" /><p><strong>{label}</strong>{description.length > 0 && <span>{description.join(" — ")}</span>}</p></li>;
                  })}</ul>
                  {milestone.year === "2008" && <span className={styles.wealthNote}>THE WEALTH MANAGEMENT CHAPTER BEGINS</span>}
                </div>
              </HistoryMilestone>
            ))}
          </HistoryTimeline>
          <div className={styles.continues}><span /><p>The journey continues</p><small>Building wealth. Enriching lives.</small></div>
        </section>

        <section className={styles.nextChapter}>
          <div><p className={styles.eyebrow}>LOOKING AHEAD, TOGETHER</p><h2>Let’s build the<br />next chapter.</h2></div>
          <div><p>Our story is built around the people we serve. Let’s talk about what comes next for you.</p><Link href="/contact-us">Start a conversation <ArrowUpRight size={19} /></Link></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
