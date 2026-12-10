import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "Giving Back — SMC Private Wealth",
  description: "SMC's compassionate commitment to the community.",
};

const PHOTOS = [
  { src: "/images/about/giving-back/blanket.jpg", alt: "Blanket distribution drive" },
  { src: "/images/about/giving-back/covid.jpg", alt: "Covid relief efforts" },
  { src: "/images/about/giving-back/food1.jpg", alt: "Food distribution" },
  { src: "/images/about/giving-back/mask.jpg", alt: "Mask distribution" },
  { src: "/images/about/giving-back/running.jpg", alt: "Community run" },
  { src: "/images/about/giving-back/winter-carnival.jpg", alt: "Winter carnival" },
];

export default function GivingBackPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Sharing the Blessings"
        eyebrow="Giving Back"
        intro="A compassionate commitment to the community — from blanket and food drives to Covid relief and children's celebrations."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
          { label: "Giving Back" },
        ]}
      >
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f5f5f4]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
