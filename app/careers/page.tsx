import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "Careers — SMC Private Wealth",
  description: "Work with the most talented teams at SMC Private Wealth.",
};

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Careers"
        eyebrow="Work with us"
        intro="Work with the most talented teams, dynamic leaders and management gurus to gain hands-on knowledge, skills and experience to boost your career."
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      >
        <p className="max-w-3xl text-[15px] leading-7 text-slate-700">
          We are committed to providing our customers with the best! This is the key
          mantra for our success. So, if you believe in continuously reinventing
          yourself and are committed to deliver the best at what you do, we have an
          excellent opportunity for you to explore and grow.
        </p>

        <section className="mt-8 rounded-2xl bg-[#f5f5f4] p-6 sm:p-8">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Life at SMC
          </h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7 text-slate-700">
            <p>
              The SMC Group focuses on strengthening the human capital to enhance the
              performance of the company. As a group, it strives to create a rewarding
              and nurturing environment for its people.
            </p>
            <p>
              The company facilitates an enviably engaging, high-performing and
              fulfilling corporate culture, and firmly believes in empowering the
              people, and creating a rewarding environment for everyone.
            </p>
            <p>
              Equal opportunities are given to optimize people&apos;s potential and improve
              their standard of living. The company ensures an equal work and equal pay
              opportunity to each and every employee of the company irrespective of
              their caste, creed, gender, age, sexuality, interests, or religion.
            </p>
          </div>
        </section>

        <section className="relative mt-8 overflow-hidden rounded-3xl bg-[#082b4c] p-8 text-white sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-[#8a6b28]/30 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Apply now</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-7 text-white/75">
              If you aspire to be a part of this challenging and dynamic workforce,
              send your updated CV — we&apos;d love to hear from you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:contactus@smcwealth.com?subject=Application%20for%20a%20role%20at%20SMC%20Private%20Wealth"
                className="group inline-flex items-center gap-2 rounded-full bg-[#e8c96a] px-6 py-2.5 text-sm font-bold text-[#082b4c] transition hover:bg-[#f3d68a]"
              >
                Send your CV
                <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
