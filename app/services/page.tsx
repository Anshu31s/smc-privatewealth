import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Layers3, Sprout } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { SERVICE_GROUPS } from "@/lib/services";
import styles from "./services.module.css";

export const metadata = {
  title: "Services — SMC Private Wealth",
  description: "Investment solutions, diversified offerings and specialist advisory designed around your wealth, your family and your future.",
};
const categories = [
  { id: "investment-solutions", label: "Build your wealth", title: "Investment expertise.\nPersonal perspective.", short: "In-house solutions", description: "Bring your ambitions into focus with investment solutions spanning public markets, private opportunities and real assets.", icon: ChartNoAxesCombined, caption: "In-house investment solutions" },
  { id: "diversified-solutions", label: "Broaden your possibilities", title: "More perspectives.\nA considered portfolio.", short: "Diversified offerings", description: "Explore third-party offerings across asset classes, chosen in the context of your goals, time horizon and appetite for risk.", icon: Layers3, caption: "Third-party investment offerings" },
  { id: "specialized-services", label: "Plan beyond the present", title: "For everything\nwealth makes possible.", short: "Specialist advisory", description: "From business milestones to the next generation, find specialist support for the decisions that reach beyond your portfolio.", icon: Sprout, caption: "Specialized services" },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="services-title">
          <div className={styles.heroCopy}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
            <p className={styles.eyebrow}><span /> A considered approach to wealth</p>
            <h1 id="services-title">Your ambitions.<br />Our expertise.<br /><em>A shared horizon.</em></h1>
            <p className={styles.heroDescription}>Wealth is personal. Your investment strategy should be too. Discover a world of possibilities, brought together around what matters to you.</p>
            <Link href="/contact-us" className={styles.primaryButton}>Let’s talk about your goals <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className={styles.explore} href="#wealth-map"><ArrowDown size={16} aria-hidden="true" /> Explore our services</a>
          </div>
          <div className={styles.heroVisual}>
            <Image src="/images/services/wealth-horizon-v2.webp" alt="Sunlit stone terrace opening onto a peaceful coastal city horizon" fill sizes="(max-width: 800px) 100vw, 52vw" preload className={styles.heroImage} />
            <div className={styles.imageCaption}><span>Perspective for the long term</span><span aria-hidden="true">01 — ∞</span></div>
          </div>
        </section>
        <section id="wealth-map" className={styles.overview} aria-labelledby="overview-title">
          <div className={styles.sectionIntro}><div><p className={styles.eyebrow}>The bigger picture</p><h2 id="overview-title">Many possibilities.<br /><em>One personal vision.</em></h2></div><p>Every financial decision is connected. Our services bring investment, diversification and specialist advice into the same conversation.</p></div>
          <div className={styles.wealthMap} aria-label="Three connected areas of wealth planning">
            <div className={styles.mapCenter}><span className={styles.orbit} aria-hidden="true" /><span className={styles.centerLabel}>At the centre</span><strong>You &amp;<br /><em>your goals</em></strong><span className={styles.centerNote}>Your life. Your priorities.<br />Your time horizon.</span></div>
            <div className={styles.mapBranches}>{categories.map((category, index) => <a key={category.id} href={`#${category.id}`} className={styles.mapBranch}><span className={styles.mapIcon}><category.icon size={23} strokeWidth={1.4} aria-hidden="true" /></span><div><span className={styles.mapNumber}>0{index + 1} / {category.short}</span><h3>{category.label}</h3><p>{index === 0 ? "Access markets and investment opportunities" : index === 1 ? "Explore complementary asset classes" : "Support your business, family and legacy"}</p></div><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>
          </div>
          <p className={styles.mapFootnote}>A connected view of our services. Your allocation is shaped by your individual circumstances.</p>
        </section>
        <nav className={styles.categoryNav} aria-label="Service categories"><div>{categories.map((category, index) => <a href={`#${category.id}`} key={category.id}><span>0{index + 1}</span>{category.short}<ArrowDown size={14} aria-hidden="true" /></a>)}</div></nav>
        <div className={styles.directory}>{SERVICE_GROUPS.map((group, index) => {
          const category = categories[index];
          return <section id={category.id} key={group.title} className={styles.serviceSection} aria-labelledby={`${category.id}-title`}>
            <div className={styles.groupIntro}><span className={styles.chapter}>0{index + 1}</span><p className={styles.eyebrow}>{category.caption}</p><h2 id={`${category.id}-title`}>{category.title}</h2><p className={styles.groupDescription}>{category.description}</p><span className={styles.serviceCount}>{String(group.entries.length).padStart(2, "0")} services to explore <ArrowRight size={16} aria-hidden="true" /></span></div>
            <div className={styles.serviceGrid}>{group.entries.map((entry) => <Link key={entry.title} href={entry.href} {...(entry.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={styles.serviceCard}><span className={styles.cardCategory}>{entry.category}</span><h3>{entry.title}</h3><p>{entry.brief}</p><span className={styles.cardAction}>{entry.external ? "Visit specialist website" : "Explore service"}<ArrowUpRight size={17} aria-hidden="true" /></span>{entry.external && <span className="sr-only"> (opens in a new tab)</span>}</Link>)}</div>
          </section>;
        })}</div>
        <section className={styles.approach} aria-labelledby="approach-title"><div className={styles.sectionIntro}><div><p className={styles.eyebrow}>A thoughtful starting point</p><h2 id="approach-title">It begins with<br /><em>understanding you.</em></h2></div><p>You don’t need to have all the answers. A conversation about your priorities helps identify the right questions.</p></div><ol className={styles.steps}>{[{ title: "Your priorities", text: "Tell us what you are working towards, and what you want your wealth to do." }, { title: "Your perspective", text: "Discuss your existing investments, time horizon and comfort with risk." }, { title: "Your possibilities", text: "Explore relevant services with our team and agree on the next steps." }].map((step, index) => <li key={step.title}><div className={styles.stepLine}><span>0{index + 1}</span><ArrowRight size={18} aria-hidden="true" /></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></section>
        <section className={styles.contact} aria-labelledby="contact-title"><div><p className={styles.eyebrow}>Your next chapter</p><h2 id="contact-title">Let’s make room for<br /><em>what comes next.</em></h2></div><div><p>Whether you have a clear plan or a few questions, our team is here to help you explore the possibilities.</p><Link href="/contact-us" className={styles.primaryButton}>Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
