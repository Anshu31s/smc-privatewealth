import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Why Us — SMC Private Wealth",
  description: "Purposeful impact, personalized advisory and tech-empowered wealth management.",
};

const PILLARS = [
  {
    title: "Integrate with Purposeful Impact",
    text: "A fusion of diversified financial instruments and personalized advisory services with strict adherence to ethical wealth management practices. Our approach aligns client portfolios with their unique financial goals — optimizing strategies for superior returns with minimal risk.",
    image: "/images/why-us/purposeful-impact.jpg",
  },
  {
    title: "Personalized Advisory",
    text: "Delivering financial advisory with perspective, our dedicated team provides personalized solutions — combining expertise and a client-centric approach to ensure the best outcomes tailored to your unique needs and goals. Giving solutions, not just another financial product.",
    image: "/images/why-us/personalized-advisory.jpg",
  },
  {
    title: "Discovering the Hidden Advantage",
    text: "Through profound research and in-depth analysis, we explore a bouquet of opportunities in the financial market — ensuring clients benefit from innovative, diversified solutions. Our commitment to uncovering hidden advantages drives cutting-edge financial products.",
    image: "/images/why-us/hidden-advantage.jpg",
  },
  {
    title: "Legacy and Trust",
    text: "Leveraging SMC Group strengths with 33+ years of dedicated service, our legacy is rooted in trust. We value relationships with transparency and integrity, providing reliable solutions. Count on us for a future built on enduring trust.",
    image: "/images/why-us/legacy.jpg",
  },
  {
    title: "Tech Empowered",
    text: "Our tech-enabled platform offers a seamless investment experience. With cutting-edge technology, real-time data and secure transactions, we empower clients to make informed decisions effortlessly — redefining the future of finance.",
    image: "/images/why-us/tech.jpg",
  },
];

export default function WhyUsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Building a Future We Believe In"
        eyebrow="Why Us"
        intro="Five reasons families and institutions place their trust — and their wealth — with SMC Private Wealth."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Why Us" },
        ]}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-14 sm:gap-20">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
              <span
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f5f5f4]",
                  i % 2 === 1 && "md:order-2",
                )}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </span>
              <div className={cn(i % 2 === 1 && "md:order-1")}>
                <p
                  aria-hidden="true"
                  className="text-[11px] font-bold tabular-nums tracking-[0.22em] text-slate-300"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {p.title}
                </h2>
                <span aria-hidden="true" className="my-4 block h-[3px] w-10 bg-[#8a6b28]" />
                <p className="max-w-md text-[15px] leading-7 text-slate-600">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
