import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Layers3, Sprout } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { ServiceCards } from "@/components/service-cards";
import { SERVICE_GROUPS } from "@/lib/services";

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
    <div className="services-page [background:#fff] [color:#122e46] [font-family:inherit] [&_a:focus-visible]:[outline:3px_solid_#a5803b] [&_a:focus-visible]:[outline-offset:5px] motion-reduce:[&_*]:[transition:none]!">
      <Navbar />
      <main id="main-content">
        <section className="services-hero [display:grid] [grid-template-columns:1.05fr_1fr] [max-width:1280px] [margin:auto] [padding:32px_40px_48px] [gap:64px] [align-items:center] [&_h1]:[font-size:clamp(38px,_4.5vw,_60px)] [&_h1]:[font-weight:650] [&_h1]:[letter-spacing:-.035em] [&_h1]:[line-height:1.12] [&_h1]:[margin:14px_0_22px] max-[1000px]:[gap:35px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[padding:24px] max-[760px]:[gap:28px] max-[480px]:[&_h1]:[font-size:40px]" aria-labelledby="services-title">
          <div className="services-hero-copy [padding:0]">
            <nav className="services-breadcrumb [display:flex] [gap:12px] [font-size:12px] [color:#64748b] [margin-bottom:48px] [&_a:hover]:[color:#082b4c] [&_a:hover]:[text-decoration:underline] max-[760px]:[margin-bottom:30px]" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
            <p className="services-eyebrow [color:#87692e] [font-size:13px] [font-weight:600]">SMC Private Wealth</p>
            <h1 id="services-title">Our services</h1>
            <p className="services-hero-description [color:#536171] [max-width:460px] [font-size:16px] [line-height:1.8] [margin-bottom:28px] max-[480px]:[font-size:15px]">Investment management, financial products and specialist advice. Explore our services to find the support that fits your goals.</p>
            <Link href="/contact-us" className="services-primary-button [display:inline-flex] [align-items:center] [justify-content:space-between] [gap:24px] [background:#082b4c] [color:#fff] [padding:14px_20px] [border-radius:4px] [font-size:14px] [font-weight:500] [transition:background_.2s] [&:hover]:[background:#1c4569]">Speak to our team <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className="services-explore [display:flex] [align-items:center] [gap:8px] [width:fit-content] [margin-top:22px] [font-size:13px] [color:#536171]" href="#wealth-map"><ArrowDown size={16} aria-hidden="true" /> Explore our services</a>
          </div>
          <div className="services-hero-visual [position:relative] [height:360px] [overflow:hidden] [border-radius:6px] max-[760px]:[height:280px] max-[480px]:[height:230px]">
            <Image src="/images/services/wealth-advisory-meeting.webp" alt="Wealth advisor discussing an investment portfolio with a couple" fill sizes="(max-width: 760px) 100vw, 50vw" preload className="services-hero-image [object-fit:cover] [object-position:center]" />

          </div>
        </section>
        <section id="wealth-map" className="services-overview [max-width:1280px] [margin:auto] [padding:40px] [scroll-margin-top:100px] [border-top:1px_solid_#e4e8ec] max-[760px]:[padding:32px_24px]" aria-labelledby="overview-title">
          <div className="services-section-intro [display:flex] [align-items:baseline] [justify-content:space-between] [gap:24px] [margin-bottom:24px] [&_h2]:[font-size:23px] [&_h2]:[font-weight:600] [&_h2]:[letter-spacing:-.025em] [&_p]:[color:#64748b] [&_p]:[font-size:14px] max-[760px]:[flex-direction:column] max-[760px]:[gap:8px]"><h2 id="overview-title">Find the support you need</h2><p>Browse by area of expertise.</p></div>
          <div aria-label="Three connected areas of wealth planning">
            <div className="services-map-branches [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border:1px_solid_#dfe5ea] [border-radius:6px] [overflow:hidden] max-[760px]:[grid-template-columns:1fr]">{categories.map((category, index) => <a key={category.id} href={`#${category.id}`} className="services-map-branch [display:flex] [align-items:flex-start] [gap:16px] [padding:25px_22px] [border-right:1px_solid_#dfe5ea] [background:#f7f9fa] [transition:background_.2s] [&:last-child]:[border-right:0] [&:hover]:[background:#edf2f5] [&_h3]:[font-size:17px] [&_h3]:[font-weight:600] [&_h3]:[margin:5px_0_8px] [&_h3]:[line-height:1.4] [&_p]:[font-size:12px] [&_p]:[line-height:1.7] [&_p]:[color:#536171] [&_>_svg]:[margin-left:auto] [&_>_svg]:[flex-shrink:0] [&_>_svg]:[color:#64748b] [&_>_svg]:[width:16px] max-[1000px]:[padding:20px_15px] max-[1000px]:[gap:10px] max-[1000px]:[&_>_svg]:[display:none] max-[760px]:[padding:20px] max-[760px]:[border-right:0] max-[760px]:[border-bottom:1px_solid_#dfe5ea] max-[760px]:[gap:18px] max-[760px]:[&:last-child]:[border-bottom:0] max-[760px]:[&_>_svg]:[display:block]"><span className="services-map-icon [color:#927235] [flex-shrink:0] [margin-top:3px]"><category.icon size={23} strokeWidth={1.4} aria-hidden="true" /></span><div><span className="services-map-number [font-size:12px] [color:#64748b]">{SERVICE_GROUPS[index].entries.length} services</span><h3>{category.label}</h3><p>{index === 0 ? "Access markets and investment opportunities" : index === 1 ? "Explore complementary asset classes" : "Support your business, family and legacy"}</p></div><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>
          </div>
        </section>
        <div className="services-directory [max-width:1280px] [margin:auto] [padding:40px] [padding-top:0] [padding-bottom:64px] max-[760px]:[padding:32px_24px]">{SERVICE_GROUPS.map((group, index) => {
          const category = categories[index];
          return <section id={category.id} key={group.title} className="services-service-section [display:grid] [grid-template-columns:280px_minmax(0,_1fr)] [gap:64px] [padding:48px_0] [border-bottom:1px_solid_#e4e8ec] [scroll-margin-top:90px] max-[1000px]:[grid-template-columns:235px_minmax(0,_1fr)] max-[1000px]:[gap:35px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:26px] max-[760px]:[padding:36px_0]" aria-labelledby={`${category.id}-title`}>
            <div className="services-group-intro [&_>_svg]:[color:#94763e] [&_h2]:[font-size:26px] [&_h2]:[font-weight:600] [&_h2]:[line-height:1.3] [&_h2]:[letter-spacing:-.025em] [&_h2]:[margin:18px_0_16px] max-[480px]:[&_h2]:[font-size:24px]"><category.icon size={28} strokeWidth={1.5} aria-hidden="true" /><h2 id={`${category.id}-title`}>{category.title}</h2><p className="services-group-description [font-size:14px] [line-height:1.8] [color:#536171] max-[760px]:[max-width:550px]">{category.description}</p><span className="services-service-count [display:flex] [align-items:center] [gap:14px] [margin-top:24px] [color:#64748b] [font-size:12px] max-[760px]:[margin-top:16px]">{String(group.entries.length).padStart(2, "0")} services to explore <ArrowRight size={16} aria-hidden="true" /></span></div>
            <ServiceCards entries={group.entries} />
          </section>;
        })}</div>
        <section className="services-contact [display:flex] [align-items:center] [justify-content:space-between] [gap:48px] [background:#f1f5f7] [padding:48px_max(40px,_calc((100vw_-_1200px)_/_2))] [&_h2]:[font-size:30px] [&_h2]:[font-weight:600] [&_h2]:[line-height:1.3] [&_h2]:[letter-spacing:-.025em] [&_p]:[max-width:480px] [&_p]:[font-size:14px] [&_p]:[line-height:1.8] [&_p]:[color:#536171] [&_p]:[margin-bottom:20px] max-[760px]:[padding:36px_24px] max-[760px]:[flex-direction:column] max-[760px]:[align-items:flex-start] max-[760px]:[gap:20px] max-[480px]:[&_h2]:[font-size:26px]" aria-labelledby="contact-title"><div><h2 id="contact-title">Not sure where to start?</h2></div><div><p>Talk to our team about your investment needs. We’ll help you understand the available options.</p><Link href="/contact-us" className="services-primary-button [display:inline-flex] [align-items:center] [justify-content:space-between] [gap:24px] [background:#082b4c] [color:#fff] [padding:14px_20px] [border-radius:4px] [font-size:14px] [font-weight:500] [transition:background_.2s] [&:hover]:[background:#1c4569]">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
