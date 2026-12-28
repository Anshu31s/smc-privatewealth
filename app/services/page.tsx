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
    <div className="services-page bg-[#fff] text-[#122e46] font-[inherit] [&_a:focus-visible]:[outline:3px_solid_#a5803b] [&_a:focus-visible]:outline-offset-[5px] motion-reduce:[&_*]:transition-none!">
      <Navbar />
      <main id="main-content">
        <section className="services-hero grid grid-cols-[1.05fr_1fr] max-w-[1280px] m-[auto] p-[32px_40px_48px] gap-[64px] items-center [&_h1]:text-[clamp(38px,_4.5vw,_60px)] [&_h1]:font-[650] [&_h1]:tracking-[-.035em] [&_h1]:leading-[1.12] [&_h1]:m-[14px_0_22px] max-[1000px]:gap-[35px] max-[760px]:grid-cols-[1fr] max-[760px]:p-[24px] max-[760px]:gap-[28px] max-[480px]:[&_h1]:text-[40px]" aria-labelledby="services-title">
          <div className="services-hero-copy p-[0]">
            <nav className="services-breadcrumb flex gap-[12px] text-[12px] text-[#64748b] mb-[48px] [&_a:hover]:text-[#082b4c] [&_a:hover]:underline max-[760px]:mb-[30px]" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>
            <p className="services-eyebrow text-[#87692e] text-[13px] font-semibold">SMC Private Wealth</p>
            <h1 id="services-title">Our services</h1>
            <p className="services-hero-description text-[#536171] max-w-[460px] text-[16px] leading-[1.8] mb-[28px] max-[480px]:text-[15px]">Investment management, financial products and specialist advice. Explore our services to find the support that fits your goals.</p>
            <Link href="/contact-us" className="services-primary-button inline-flex items-center justify-between gap-[24px] bg-[#082b4c] text-[#fff] p-[14px_20px] rounded-[4px] text-[14px] font-medium [transition:background_.2s] [&:hover]:bg-[#1c4569]">Speak to our team <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className="services-explore flex items-center gap-[8px] w-[fit-content] mt-[22px] text-[13px] text-[#536171]" href="#wealth-map"><ArrowDown size={16} aria-hidden="true" /> Explore our services</a>
          </div>
          <div className="services-hero-visual relative h-[360px] overflow-hidden rounded-[6px] max-[760px]:h-[280px] max-[480px]:h-[230px]">
            <Image src="/images/services/wealth-advisory-meeting.webp" alt="Wealth advisor discussing an investment portfolio with a couple" fill sizes="(max-width: 760px) 100vw, 50vw" preload className="services-hero-image object-cover object-center" />

          </div>
        </section>
        <section id="wealth-map" className="services-overview max-w-[1280px] m-[auto] p-[40px] scroll-mt-[100px] [border-top:1px_solid_#e4e8ec] max-[760px]:p-[32px_24px]" aria-labelledby="overview-title">
          <div className="services-section-intro flex items-baseline justify-between gap-[24px] mb-[24px] [&_h2]:text-[23px] [&_h2]:font-semibold [&_h2]:tracking-[-.025em] [&_p]:text-[#64748b] [&_p]:text-[14px] max-[760px]:flex-col max-[760px]:gap-[8px]"><h2 id="overview-title">Find the support you need</h2><p>Browse by area of expertise.</p></div>
          <div aria-label="Three connected areas of wealth planning">
            <div className="services-map-branches grid grid-cols-[repeat(3,_minmax(0,_1fr))] [border:1px_solid_#dfe5ea] rounded-[6px] overflow-hidden max-[760px]:grid-cols-[1fr]">{categories.map((category, index) => <a key={category.id} href={`#${category.id}`} className="services-map-branch flex items-start gap-[16px] p-[25px_22px] [border-right:1px_solid_#dfe5ea] bg-[#f7f9fa] [transition:background_.2s] [&:last-child]:[border-right:0] [&:hover]:bg-[#edf2f5] [&_h3]:text-[17px] [&_h3]:font-semibold [&_h3]:m-[5px_0_8px] [&_h3]:leading-[1.4] [&_p]:text-[12px] [&_p]:leading-[1.7] [&_p]:text-[#536171] [&_>_svg]:ml-[auto] [&_>_svg]:shrink-0 [&_>_svg]:text-[#64748b] [&_>_svg]:w-[16px] max-[1000px]:p-[20px_15px] max-[1000px]:gap-[10px] max-[1000px]:[&_>_svg]:hidden max-[760px]:p-[20px] max-[760px]:[border-right:0] max-[760px]:[border-bottom:1px_solid_#dfe5ea] max-[760px]:gap-[18px] max-[760px]:[&:last-child]:[border-bottom:0] max-[760px]:[&_>_svg]:block"><span className="services-map-icon text-[#927235] shrink-0 mt-[3px]"><category.icon size={23} strokeWidth={1.4} aria-hidden="true" /></span><div><span className="services-map-number text-[12px] text-[#64748b]">{SERVICE_GROUPS[index].entries.length} services</span><h3>{category.label}</h3><p>{index === 0 ? "Access markets and investment opportunities" : index === 1 ? "Explore complementary asset classes" : "Support your business, family and legacy"}</p></div><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>
          </div>
        </section>
        <div className="services-directory max-w-[1280px] m-[auto] p-[40px] pt-[0] pb-[64px] max-[760px]:p-[32px_24px]">{SERVICE_GROUPS.map((group, index) => {
          const category = categories[index];
          return <section id={category.id} key={group.title} className="services-service-section grid grid-cols-[280px_minmax(0,_1fr)] gap-[64px] p-[48px_0] [border-bottom:1px_solid_#e4e8ec] scroll-mt-[90px] max-[1000px]:grid-cols-[235px_minmax(0,_1fr)] max-[1000px]:gap-[35px] max-[760px]:grid-cols-[1fr] max-[760px]:gap-[26px] max-[760px]:p-[36px_0]" aria-labelledby={`${category.id}-title`}>
            <div className="services-group-intro [&_>_svg]:text-[#94763e] [&_h2]:text-[26px] [&_h2]:font-semibold [&_h2]:leading-[1.3] [&_h2]:tracking-[-.025em] [&_h2]:m-[18px_0_16px] max-[480px]:[&_h2]:text-[24px]"><category.icon size={28} strokeWidth={1.5} aria-hidden="true" /><h2 id={`${category.id}-title`}>{category.title}</h2><p className="services-group-description text-[14px] leading-[1.8] text-[#536171] max-[760px]:max-w-[550px]">{category.description}</p><span className="services-service-count flex items-center gap-[14px] mt-[24px] text-[#64748b] text-[12px] max-[760px]:mt-[16px]">{String(group.entries.length).padStart(2, "0")} services to explore <ArrowRight size={16} aria-hidden="true" /></span></div>
            <ServiceCards entries={group.entries} />
          </section>;
        })}</div>
        <section className="services-contact flex items-center justify-between gap-[48px] bg-[#f1f5f7] p-[48px_max(40px,_calc((100vw_-_1200px)_/_2))] [&_h2]:text-[30px] [&_h2]:font-semibold [&_h2]:leading-[1.3] [&_h2]:tracking-[-.025em] [&_p]:max-w-[480px] [&_p]:text-[14px] [&_p]:leading-[1.8] [&_p]:text-[#536171] [&_p]:mb-[20px] max-[760px]:p-[36px_24px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[20px] max-[480px]:[&_h2]:text-[26px]" aria-labelledby="contact-title"><div><h2 id="contact-title">Not sure where to start?</h2></div><div><p>Talk to our team about your investment needs. We’ll help you understand the available options.</p><Link href="/contact-us" className="services-primary-button inline-flex items-center justify-between gap-[24px] bg-[#082b4c] text-[#fff] p-[14px_20px] rounded-[4px] text-[14px] font-medium [transition:background_.2s] [&:hover]:bg-[#1c4569]">Start a conversation <ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
      </main>
      <SiteFooter />
    </div>
  );
}
