import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "History — SMC Private Wealth",
  description: "Milestones in the SMC journey, from 1990 to today.",
};

const MILESTONES: { year: string; items: string[] }[] = [
  { year: "1990", items: ["Founders — Mr. Subhash C. Aggarwal & Mr. Mahesh C. Gupta took the membership of DSE"] },
  {
    year: "1995",
    items: [
      "Equity brokerage — trading platform for equities",
      "Arbitrage — proprietary & client funds monetizing market mispricings",
    ],
  },
  {
    year: "2000",
    items: [
      "Depository Participant services",
      "F&O trading & clearing — futures and options segment",
    ],
  },
  { year: "2003", items: ["Commodity brokerage — trading platforms for commodities"] },
  { year: "2005", items: ["Research services — fundamental & technical research in equity & commodities"] },
  {
    year: "2006",
    items: [
      "Distribution of financial products — IPOs & mutual funds",
      "Insurance distribution — life and general insurance",
    ],
  },
  {
    year: "2007",
    items: ["NRI business — trading and advisory services", "Institutional desk — trading and advisory services"],
  },
  {
    year: "2008",
    items: [
      "Online trading — equities, derivatives & commodities",
      "Wealth management — client-based portfolio & wealth management",
      "Investment banking — fund raising via IPO, debt & PE",
      "Currency brokerage & NBFC — margin funding & IPO financing",
    ],
  },
  { year: "2010", items: ["Corporate hedging desk — currency & commodity hedging"] },
  { year: "2014", items: ["Real estate advisory — broking, mortgage and loan advisory"] },
  {
    year: "2016",
    items: [
      "National Pension System — POP for NPS",
      "SMC Global — stock broker & clearing member on India International Exchange derivatives",
    ],
  },
  { year: "2017", items: ["SMC Insurance POS — IRDA-approved distribution partner for general & life insurance"] },
];

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="History"
        eyebrow="SMC Group · Since 1990"
        intro="Started in 1990, SMC is a well-diversified financial services company in India & abroad, offering one-stop investment solutions in trading & investments — growing with its clients and creating valuable relationships."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
          { label: "History" },
        ]}
      >
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Milestones — our journey over the years
        </h2>
        <ol className="mt-8 border-l-2 border-slate-200">
          {MILESTONES.map((m) => (
            <li key={m.year} className="relative pb-8 pl-8 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-1 size-3 rounded-full bg-[#8a6b28] ring-4 ring-[#faf3e3]"
              />
              <p className="text-sm font-bold tabular-nums tracking-wide text-[#063D52]">
                {m.year}
              </p>
              <ul className="mt-1.5 space-y-1">
                {m.items.map((item) => (
                  <li key={item} className="text-[15px] leading-6 text-slate-600">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
