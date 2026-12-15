import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";
import { LeadershipTeam } from "@/components/leadership-team";

export const metadata = {
  title: "Leadership — SMC Private Wealth",
  description: "Vision, mission and the management team at SMC Private Wealth.",
};

const TEAM = [
  {
    name: "Dr. D.K Aggarwal",
    tag: "CMD",
    stats: [
      { value: "28+ yrs", label: "Experience" },
      { value: "ICAI", label: "Fellow" },
      { value: "PHDCCI", label: "President" },
    ],
    shortRole: "CMD, SMC Capitals",
    role: "CMD — SMC Capitals Ltd. and SMC Investments & Advisors Ltd.; Chairman & Director — SMC Real Estate Advisors Pvt. Ltd. and SMC Comtrade Ltd.",
    image: "/images/about/leadership/dk-aggarwal.jpg",
    bio: [
      "Associated with SMC since its inception as a promoter, Dr. Aggarwal has led SMC into a multi-dimensional company. A fellow member of ICAI and National President of PHDCCI, he brings 28+ years across equity, derivatives, commodity, debt, forex, real estate, fund management and risk management.",
      "He has received The Distinguished Entrepreneurship Award (PHDCCI) and the SME Leader 2018 Award (ICAI). His views are sought after by print and TV media, and he serves on the board advisory committees of MCX, MSEI and NCDEX.",
    ],
  },
  {
    name: "Mr. Ayush Aggarwal",
    tag: "CIO",
    stats: [
      { value: "CIO", label: "SMC Wealth" },
      { value: "MBA", label: "SPJIMR" },
      { value: "30%", label: "PMS CAGR" },
    ],
    shortRole: "Director & CIO",
    role: "Director — SMC Group; CIO — SMC Private Wealth",
    image: "/images/about/leadership/ayush-aggarwal.jpg",
    bio: [
      "A young, dynamic leader heading portfolio management at SMC Private Wealth. An MBA from SP Jain Institute of Management and Research, Mumbai, he is known for identifying high-growth, fundamentally strong companies.",
      "Under his leadership, SMC's SEBI-registered PMS Growth scheme returned a CAGR of over 30% for three years (as on 31st March 2023).",
    ],
  },
  {
    name: "Ms. Anshika Aggarwal",
    tag: "Director",
    stats: [
      { value: "WTD", label: "SMC Investments" },
      { value: "CA", label: "ICAI" },
      { value: "EY", label: "Alumnus" },
    ],
    shortRole: "Whole Time Director",
    role: "Whole Time Director — SMC Investments and Advisors Ltd.",
    image: "/images/about/leadership/anshika-aggarwal.jpg",
    bio: [
      "Driving SMC's loan distribution business IndiakaLoan.com, positioning SMC in real estate advisory and overseeing treasury.",
      "A qualified Chartered Accountant (Delhi University), formerly with Ernst & Young in business tax and regulatory consultancy, and a member of the Young Business Leaders Forum – PHDCCI.",
    ],
  },
  {
    name: "Mr. S.S Bansal",
    tag: "CFO",
    stats: [
      { value: "20+ yrs", label: "Experience" },
      { value: "ICAI", label: "Fellow" },
      { value: "Law", label: "Graduate" },
    ],
    shortRole: "CFO",
    role: "CFO — SMC Investments and Advisors",
    image: "/images/about/leadership/ss-bansal.jpg",
    bio: [
      "A law graduate and fellow member of ICAI with 20+ years across securities-market regulation, financial management, corporate governance, corporate law and tax planning.",
      "He advises high net-worth clients on investment ideas, portfolio management and tax planning.",
    ],
  },
];

export default function LeadershipPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Leadership"
        intro="SMC Private Wealth is a premium vertical of SMC Global Securities Ltd. Dedicated Wealth Managers develop personalized strategies by carefully understanding each client's financial requirements and objectives."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about-us" },
          { label: "Leadership" },
        ]}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a6b28]">
              Our Vision
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-700">
              To be a highly admired & respected investment management and advisory company —
              in its professional workforce, robust processes, sound systems and extensive,
              innovative product range — backed by above-average investment performance and
              trusted advice.
            </p>
          </section>
          <section className="rounded-2xl bg-[#f5f5f4] p-6 sm:p-7">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a6b28]">
              Our Mission
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-700">
              To be the leader in wealth enhancement & preservation in India by seeking
              sustainable, healthy investment opportunities — with an unrelenting commitment
              to service excellence.
            </p>
          </section>
        </div>

        <h2 className="mt-12 text-2xl font-bold tracking-tight text-slate-900">
          Management Team
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Our team has a judicious mix of experience and youth who work tirelessly to help
          the company grow from strength to strength.
        </p>
        <div className="mt-6">
          <LeadershipTeam team={TEAM} />
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
