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
  { id: "investment-solutions", label: "Investments", title: "In-house investment solutions", short: "In-house solutions", description: "Bring your ambitions into focus with investment solutions spanning public markets, private opportunities and real assets.", icon: ChartNoAxesCombined, caption: "In-house investment solutions" },
  { id: "diversified-solutions", label: "Diversification", title: "Diversified investment solutions", short: "Diversified offerings", description: "Explore third-party offerings across asset classes, chosen in the context of your goals, time horizon and appetite for risk.", icon: Layers3, caption: "Third-party investment offerings" },
  { id: "specialized-services", label: "Specialist support", title: "Specialized services", short: "Specialist advisory", description: "From business milestones to the next generation, find specialist support for the decisions that reach beyond your portfolio.", icon: Sprout, caption: "Specialized services" },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="services-title">
          <div className={styles.heroCopy}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
            <p className={styles.eyebrow}>SMC Private Wealth</p>
            <h1 id="services-title">Our services</h1>
            <p className={styles.heroDescription}>Investment management, financial products and specialist advice. Explore our services to find the support that fits your goals.</p>
            <Link href="/contact-us" className={styles.primaryButton}>Speak to our team <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className={styles.explore} href="#wealth-map"><ArrowDown size={16} aria-hidden="true" /> Explore our services</a>
          </div>
          <div className={styles.heroVisual}>
            <Image src="/images/services/wealth-advisory-meeting.webp" alt="Wealth advisor discussing an investment portfolio with a couple" fill sizes="(max-width: 760px) 100vw, 50vw" preload className={styles.heroImage} />

          </div>
        </section>
        <section id="wealth-map" className={styles.overview} aria-labelledby="overview-title">
          <div className={styles.sectionIntro}><h2 id="overview-title">Find the support you need</h2><p>Browse by area of expertise.</p></div>
          <div aria-label="Three connected areas of wealth planning">
            <div className={styles.mapBranches}>{categories.map((category, index) => <a key={category.id} href={`#${category.id}`} className={styles.mapBranch}><span className={styles.mapIcon}><category.icon size={23} strokeWidth={1.4} aria-hidden="true" /></span><div><span className={styles.mapNumber}>{SERVICE_GROUPS[index].entries.length} services</span><h3>{category.label}</h3><p>{index === 0 ? "Access markets and investment opportunities" : index === 1 ? "Explore complementary asset classes" : "Support your business, family and legacy"}</p></div><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>
          </div>
        </section>
        <div className={styles.directory}>{SERVICE_GROUPS.map((group, index) => {
          const category = categories[index];
          return <section id={category.id} key={group.title} className={styles.serviceSection} aria-labelledby={`${category.id}-title`}>
            <div className={styles.groupIntro}><category.icon size={28} strokeWidth={1.5} aria-hidden="true" /><h2 id={`${category.id}-title`}>{category.title}</h2><p className={styles.groupDescription}>{category.description}</p><span className={styles.serviceCount}>{String(group.entries.length).padStart(2, "0")} services to explore <ArrowRight size={16} aria-hidden="true" /></span></div>
            <div className={styles.serviceGrid}>{group.entries.map((entry) => <Link key={entry.title} href={entry.href} {...(entry.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={styles.serviceCard}><span className={styles.cardCategory}>{entry.category}</span><h3>{entry.title}</h3><p>{entry.brief}</p><span className={styles.cardAction}>{entry.external ? "Visit specialist website" : "Explore service"}<ArrowUpRight size={17} aria-hidden="true" /></span>{entry.external && <span className="sr-only"> (opens in a new tab)</span>}</Link>)}</div>
          </section>;
        })}</div>
        <section className={styles.contact} aria-labelledby="contact-title"><div><h2 id="contact-title">Not sure where to start?</h2></div><div><p>Talk to our team about your investment needs. We’ll help you understand the available options.</p><Link href="/contact-us" className={styles.primaryButton}>Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
