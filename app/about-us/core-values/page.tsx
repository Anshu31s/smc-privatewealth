import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Core Values — SMC Private Wealth",
  description: "The guiding principles behind every recommendation we make.",
};

const VALUES = [
  {
    title: "Trustworthy",
    text: "Keeping our promise, every time. Clients trust us with their life's savings, and we honour that trust by doing exactly what we say — consistently, and without exception.",
    image: "/images/about/values/trustworthy.jpg",
  },
  {
    title: "Integrity",
    text: "Being ethical builds trust. We recommend only what is right for the client — even when no one is watching, and even when it earns us less.",
    image: "/images/about/values/integrity.jpg",
  },
  {
    title: "Relationship",
    text: "One transaction, lifetime relationship. We measure success not in trades closed but in decades-long partnerships with families across generations.",
    image: "/images/about/values/relationship.jpg",
  },
  {
    title: "Innovation",
    text: "Being ahead, with research and technology. From PMS strategies to digital-first service, we stay ahead so our clients stay ahead.",
    image: "/images/about/values/innovation.jpg",
  },
  {
    title: "Passion",
    text: "Helping people achieve financial goals. Wealth management is personal work — we bring genuine energy and care to every portfolio we touch.",
    image: "/images/about/values/passion.jpg",
  },
];

export default function CoreValuesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Our Guiding Principles"
        intro="Five principles sit behind every recommendation we make — and every relationship we keep."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
          { label: "Core Values" },
        ]}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-14 sm:gap-20">
          {VALUES.map((v, i) => (
            <div
              key={v.title}
              className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
            >
              <span
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f5f5f4]",
                  i % 2 === 1 && "md:order-2",
                )}
              >
                <Image
                  src={v.image}
                  alt={v.title}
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
                  {v.title}
                </h2>
                <span aria-hidden="true" className="my-4 block h-[3px] w-10 bg-[#8a6b28]" />
                <p className="max-w-md text-[15px] leading-7 text-slate-600">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
