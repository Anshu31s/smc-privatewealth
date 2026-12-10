import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "Leadership — SMC Private Wealth",
  description: "Vision, mission and the management team at SMC Private Wealth.",
};

const TEAM = [
  {
    name: "Dr. D.K Aggarwal",
    role: "CMD — SMC Capitals Ltd. and SMC Investments & Advisors Ltd.; Chairman & Director — SMC Real Estate Advisors Pvt. Ltd. and SMC Comtrade Ltd.",
    image: "/images/about/leadership/dk-aggarwal.jpg",
    bio: "Associated with SMC since its inception as a promoter, Dr. Aggarwal has led SMC into a multi-dimensional company. A fellow member of ICAI and National President of PHDCCI, he brings 28+ years across equity, derivatives, commodity, debt, forex, real estate, fund management and risk management. He has received The Distinguished Entrepreneurship Award (PHDCCI) and the SME Leader 2018 Award (ICAI).",
  },
  {
    name: "Mr. Ayush Aggarwal",
    role: "Director — SMC Group; CIO — SMC Private Wealth",
    image: "/images/about/leadership/ayush-aggarwal.jpg",
    bio: "A young, dynamic leader heading portfolio management at SMC Private Wealth. An MBA from SP Jain Institute of Management and Research, Mumbai, he is known for identifying high-growth, fundamentally strong companies. Under his leadership, SMC's SEBI-registered PMS Growth scheme returned a CAGR of over 30% for three years (as on 31st March 2023).",
  },
  {
    name: "Ms. Anshika Aggarwal",
    role: "Whole Time Director — SMC Investments and Advisors Ltd.",
    image: "/images/about/leadership/anshika-aggarwal.jpg",
    bio: "Driving SMC's loan distribution business IndiakaLoan.com, positioning SMC in real estate advisory and overseeing treasury. A qualified Chartered Accountant (Delhi University), formerly with Ernst & Young in business tax and regulatory consultancy, and a member of the Young Business Leaders Forum – PHDCCI.",
  },
  {
    name: "Mr. S.S Bansal",
    role: "CFO — SMC Investments and Advisors",
    image: "/images/about/leadership/ss-bansal.jpg",
    bio: "A law graduate and fellow member of ICAI with 20+ years across securities-market regulation, financial management, corporate governance, corporate law and tax planning. He advises high net-worth clients on investment ideas, portfolio management and tax planning.",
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
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {TEAM.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-2xl bg-[#f5f5f4]">
              <div className="flex gap-5 p-6">
                <span className="relative block size-24 shrink-0 overflow-hidden rounded-xl bg-white sm:size-28">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase leading-5 tracking-[0.06em] text-slate-500">
                    {member.role}
                  </p>
                </div>
              </div>
              <p className="px-6 pb-6 text-sm leading-6 text-slate-600">{member.bio}</p>
            </article>
          ))}
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
