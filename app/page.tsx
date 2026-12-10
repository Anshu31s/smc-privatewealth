import { HeroCarousel } from "@/components/hero-carousel";
import { Navbar } from "@/components/navbar";
import { StatsStrip } from "@/components/stats-strip";
import { FeatureCarousel } from "@/components/feature-carousel";
import { LatestNews } from "@/components/latest-news";
import { ClientStories } from "@/components/client-stories";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <div id="home" className="min-h-screen bg-[#fafaf8] text-slate-900">
      <Navbar />
      <main>
        <HeroCarousel />
        <Reveal>
          <StatsStrip />
        </Reveal>
        <Reveal delay={0.05}>
          <FeatureCarousel />
        </Reveal>
        <Reveal delay={0.05}>
          <LatestNews />
        </Reveal>
        <Reveal delay={0.05}>
          <ClientStories />
        </Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}



