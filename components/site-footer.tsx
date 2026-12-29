"use client";

import {
  FooterSection,
  type FooterLinkColumn,
  type FooterSocialLink,
} from "@/components/ui/footer-section";
import { Mail, Phone } from "lucide-react";

function BrandIcon({ d, fill = false }: { d?: string; fill?: boolean }) {
  if (fill) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d ? (
        <path d={d} />
      ) : (
        <>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </>
      )}
    </svg>
  );
}

const SOCIALS: FooterSocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/SMCPrivateWealth",
    icon: <BrandIcon d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/smc-wealth-private",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/smcprivatewealth/",
    icon: <BrandIcon />,
  },
  {
    label: "X",
    href: "https://twitter.com/SMCPvtWealth",
    icon: (
      <BrandIcon
        fill
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    ),
  },
];

const COLUMNS: FooterLinkColumn[] = [
  { title: "Knowledge Hub", links: [
    { label: "Glossary", href: "/knowledge-hub/glossary" },
    { label: "Mutual Funds", href: "/knowledge-hub/mutual-funds" },
    { label: "Bonds", href: "/knowledge-hub/bonds" },
    { label: "Calculators", href: "/knowledge-hub/calculators" },
    { label: "Newsletters", href: "/knowledge-hub/newsletters" },
    { label: "Downloads", href: "/knowledge-hub/downloads" },
  ] },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Why Us", href: "/why-us" },
      { label: "Partner With Us", href: "/partner-us" },
      { label: "Media", href: "/media" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Contact Us",
    links: [
      {
        label: (
          <span className="inline-flex items-center gap-2">
            <Phone aria-hidden className="size-4 shrink-0" />
            +91-11-40815200
          </span>
        ),
        href: "tel:+911140815200",
      },
      {
        label: (
          <span className="inline-flex max-w-full items-start gap-2">
            <Mail aria-hidden className="size-4 shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">contactus@smcwealth.com</span>
          </span>
        ),
        href: "mailto:contactus@smcwealth.com",
      },
    ],
  },
];

const OTHER_WEBSITES = [
  "www.smctradeonline.com",
  "www.smcindiaonline.com",
  "www.smcfinance.com",
  "www.smcinsurance.com",
  "www.smccapitals.com",
  "www.stoxkart.com",
  "www.smccomex.com",
  "www.indiakaloans.com",
  "www.smcinvesteasy.com",
  "www.smccoins.com",
];

function Logo() {
  return (
    <img
      src="/images/smc-private-wealth-logo-gold.png"
      alt="SMC Private Wealth"
      className="h-10 w-auto max-w-[280px] object-contain object-left"
    />
  );
}

async function subscribe(email: string) {
  // Demo only — replace with your newsletter API call.
  await new Promise<void>((resolve) => window.setTimeout(resolve, 1100));
  console.log("Subscribed:", email);
}

export function SiteFooter() {
  return (
    <div className="border-t border-[#e8e7df] bg-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <FooterSection
          logo={<Logo />}
          tagline="Building Wealth, Enriching Lives. A wealth management vertical of SMC Global Securities Ltd."
          socials={SOCIALS}
          columns={COLUMNS}
          newsletter={{
            title: "LET'S START A CONVERSATION",
            description: "Get in touch with our team of experts to help create a tailor made service for you.",
            placeholder: "Enter your email",
            buttonLabel: "Request A Call-Back",
          }}
          onSubscribe={subscribe}
          otherWebsites={OTHER_WEBSITES}
          copyright="SMC Private Wealth. All rights reserved."
          year={2026}
          legalLinks={[
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Disclosure Document", href: "/disclosure-document" },
            { label: "Careers", href: "/careers" },
          ]}
        />
        <div className="grid gap-6 border-t border-border py-6 text-xs leading-5 text-muted-foreground md:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-foreground">Registered Office - Delhi</p>
            <p className="mt-1.5">
              SMC Global Securities Limited
              <br />
              1116B, Shanti Chambers, Pusa Road, New Delhi - 110005
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-sm font-medium text-foreground">License Numbers</p>
            <p className="mt-1.5">
              Stock Broker - INZ000199438
              <br />
              Research Analyst - INH100001849
              <br />
              ARN Number - 29345
            </p>
          </div>
        </div>
        <div className="flex justify-end pb-5">
          <a
            href="http://203.145.169.38:8081/FAWNEW/FAWorkstation/login.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm text-xs text-muted-foreground transition-colors hover:text-[#8a6b28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a6b28]"
          >
            MF Login
          </a>
        </div>
      </div>
    </div>
  );
}
