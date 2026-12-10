import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "Awards — SMC Private Wealth",
  description: "Awards and recognition earned by SMC.",
};

const AWARDS = [
  { src: "/images/about/awards/aafm.jpg", caption: "AAFM — American Academy of Financial Management" },
  { src: "/images/about/awards/entrepreneurship.jpg", caption: "Distinguished Entrepreneurship Award" },
  { src: "/images/about/awards/dare-to-dream.jpg", caption: "Dare to Dream Awards" },
  {
    src: "/images/about/awards/president-meet.jpg",
    caption: "Meeting with Shri Ram Nath Kovind, Hon'ble President of India (18th September 2018, Rashtrapati Bhawan, New Delhi)",
  },
  {
    src: "/images/about/awards/annual-session.jpg",
    caption: "114th Annual Session 2019 (30th September 2019, Hotel Le-Meridien, New Delhi)",
  },
  {
    src: "/images/about/awards/finance-minister.jpg",
    caption: "Our CMD Dr. D.K Aggarwal meeting Hon'ble Finance Minister Smt. Nirmala Sitharaman — Budget 2020 proposals as President of PHD Chamber of Commerce",
  },
  {
    src: "/images/about/awards/president-memento.jpg",
    caption: "Our CMD Dr. D.K Aggarwal meeting Hon'ble President of India Shri Ram Nath Kovind and presenting the memento (2021)",
  },
];

export default function AwardsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="One transaction. Lifetime relationship."
        eyebrow="Awards"
        intro="Recognition of entrepreneurship, leadership and trusted advice — earned over three decades."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
          { label: "Awards" },
        ]}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {AWARDS.map((award) => (
            <figure key={award.src} className="overflow-hidden rounded-2xl bg-[#f5f5f4]">
              <span className="relative block aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={award.src}
                  alt={award.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </span>
              <figcaption className="p-5 text-sm font-medium leading-6 text-slate-700">
                {award.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
