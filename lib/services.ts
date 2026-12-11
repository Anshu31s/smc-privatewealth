export type ServiceSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ServiceDetail = {
  slug: string;
  title: string;
  category: string;
  intro: string[];
  points: string[];
  sections?: ServiceSection[];
};

const contactCta = "Please fill the following details";

// Copy below is verbatim from https://www.smcprivatewealth.com/services/*.
export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "equity-commodity-trading",
    title: "Equity / Commodity Trading",
    category: "In House Investment Solutions",
    intro: [
      "SMC offers advanced broking services across equity, derivative, currency and asset classes and executions in cash & future equities.",
      "We enable the retail & corporate investors enjoy the benefits of equity trading in NSE & BSE. The SMC research team guides the investors to make wise trading & investment decisions in equity spot and derivative markets.",
      "Thanks to its extensive market knowledge, innovative tools and dedicated client relationships, SMC has become the preferred choice for investors for both equity and derivatives trading.",
    ],
    points: [],
    sections: [
      {
        heading: "Commodities",
        paragraphs: [
          "We enable the retail & corporate investors to diversify their portfolio and enjoy the benefits of commodity trading in MCX, NCDEX. The SMC research team guides the investors to make wise trading & investment decisions in metals, agri-commodities, bullions, crude oil, etc.",
          "Statutory Requirement: As per SEBI guidelines, this is to inform all our clients that SMC Global Securities Ltd. has been appointed as a Designated Market Maker for MCX Gold Options contract.",
        ],
      },
      {
        heading: "Our Edge",
        bullets: [
          "Research team with trained equity professionals, who help you take informed investment decisions and build a healthy portfolio",
          "Research support by a pool of skilled research analysts",
          "We have dedicated RMs and Dealers",
          "Focused services which make investments in different asset classes simple.",
          "SMS service providing intraday research support to the clients.",
          "Competitive brokerage rates",
          "Call & Trade facility through a simple phone call",
          "A robust online trading platform",
          "Regular updates given on stock results, earnings, bonus, shareholding patterns, etc.",
        ],
      },
    ],
  },
  {
    slug: "forex-and-commodity-hedging",
    title: "Forex & Commodity Hedging",
    category: "In House Investment Solutions",
    intro: [
      "Our “Value for Money” proposition for the client’s enjoying FX exposure is to create transparency in the FX transactions which they undertake with their banker. The primary objective is to empower our client’s with unparalleled knowledge of market & creating awareness on the Cash/Tom/Spot/ Premiums and Forward rates for their FX deals through our live FX Portal termed as “SMC Live FX Platform”.",
      "With years of experience in the market we intend to utilize our expertise on market analysis & customized financial strategies to optimize the benefit gained by client as they route their transaction through their existing banking channel while collaborating with SMC as their FX Consultant.",
    ],
    points: [],
    sections: [
      {
        heading: "Our Core Strength",
        bullets: [
          "SMC Live FX software allowing you to have access to the live cash, spot, tom as well as Forward premium rates",
          "Dedicated Priority Relationship Manager for continuous FX research support",
          "Access to the dealing desk to negotiate the FX conversions rates with your banker as per the agreed margins",
          "FX MIS system to gauge the Performance on regular basis",
        ],
      },
      {
        heading: "Benefits",
        bullets: [
          "Transparency Risk minimized",
          "FX transaction cost minimized",
          "Risk due to FX exchange rate fluctuation minimized",
          "Understanding the Client’s Business and Assisting with Customized Risk Management Solutions",
          "Providing in-house infrastructure for their FX transaction",
          "Periodic performance analysis depicting the value addiction bought by SMC on the client FX exposure",
        ],
      },
    ],
  },
  {
    slug: "nri-services",
    title: "NRI Services",
    category: "In House Investment Solutions",
    intro: [
      "NRI and PIO can invest in Indian stock markets on Repatriable and Non Repatriable basis through NRE and NRO accounts respectively.",
    ],
    points: [],
    sections: [
      {
        heading: "Investment avenues are",
        bullets: [
          "Shares",
          "Real Estate",
          "Mutual Funds / IPO’s (Initial Public Offerings)",
          "Fixed Income instruments like Government Securities, Bonds, Corporate FDs",
          "Portfolio Management Schemes",
          "Alternate Investment Funds",
          "Insurances",
        ],
      },
      {
        paragraphs: [
          "For PIS Investments (NRO or NRE) clients are required to open a Portfolio Investment Scheme account. It is the approved investment route for NRIs in India.",
          "To support NRE PIS investments, SMC has tied up with various banks",
        ],
        bullets: ["Axis Bank", "HDFC", "Yes", "ICICI", "IDFC", "Kotak"],
      },
      {
        paragraphs: [
          "In case of Non – repatriable non-PIS investment client can choose any NRO bank account in India.",
          "SMC has built superior trading infrastructure and platform to offer the same to its Foreign Portfolio Investor clients. We have built a strong team with world class infrastructure acquired from one of the world’s best vendors.",
        ],
      },
    ],
  },
  {
    slug: "fpi-services",
    title: "FPI Services",
    category: "In House Investment Solutions",
    intro: [],
    points: [],
    sections: [
      {
        heading: "Our USP",
        bullets: [
          "We are custody agnostic and clearing service providers.",
          "We have co-location presence in all the trading venues in India namely NSE, BSE, MCX.",
          "Best in class hardware to facilitate ultra-low latency trading.",
          "Ability to provide passive risk monitoring to clients who are interested in low latency setup.",
          "Multiple options in terms of connectivity and risk management to facilitate trading in India.",
          "Multiple brokerage models including volume based, fixed and profit sharing.",
          "Can provide high quality market data for all the products traded in India for your study.",
          "Award winning research desk.",
        ],
      },
    ],
  },
  {
    slug: "ipos",
    title: "IPOs — Opportunities in Equity and Debt",
    category: "In House Investment Solutions",
    intro: [
      "IPO, also known as Initial Public Offering is when a private company sells its shares and offers it to the public for the first time. This allows investors to buy shares early and if the firm expands, then they may benefit from the high share prices.",
    ],
    points: [],
    sections: [
      {
        heading: "IPOs let you have:",
        bullets: [
          "1st Opportunity to Buy Shares: Investors have an opportunity to buy stakes directly from the company unlike other investors who trade via public market exchange. It can be exciting to be part of a company at such a ground level.",
          "Potential High Returns: Early investment in a company’s stock can lead to big profits as business performance is reflected by a rise in the price of its share. IPOs, therefore, have the flexibility of earning huge returns if the investor invest in the IPO for long term and company keeps on generating consistent profits.",
          "Early Investment Opportunity: Being a shareholder when the company goes public allows the investors to be part of the company’s progress from the time when they invest. For those who are sure about the company’s objectives and its perspectives, this may be rather enticing.",
          "Market Perception: Generally, an IPO has the tendency of bringing more visibility or credibility to the business firm. The IPOs are crucial to the reputation and additional investments in a company.",
        ],
      },
    ],
  },
  {
    slug: "govt-corporate-bonds-debt-papers",
    title: "Govt. & Corporate Bonds and Debt Papers",
    category: "In House Investment Solutions",
    intro: [],
    points: [],
    sections: [
      {
        heading: "Corporate bonds",
        paragraphs: [
          "Corporation bonds, or as they are also known as corporate bonds, are financial obligations in the form of securities which corporations offer to the public in exchange for capital. In simpler words investors give their money out to the company and in return they are given a fixed amount of interest to be paid as well as the face value of the bond after the bond has reached its due date. The payouts are higher as compared to government securities but have varying risk borne out of the credit rating of the firm that floats the Instruments.",
        ],
      },
      {
        heading: "Major features to know about Corporate Bonds",
        bullets: [
          "Higher Returns: Compared to government bonds, corporate bonds are relatively riskier for investors; therefore, they are issued with higher interest rates. This makes it attractive for investors in need of income and who can handle the associated risks.",
          "Credit Ratings: Corporate bonds receive credit ratings from Moody’s, Standard & Poor’s or Fitch which are based on the company’s capacity to repay loans. The better bureaus bonds are investment grade bonds, yield relatively low returns than the risky bonds but less likely to default while the risky bonds yield a high return but contain high probabilities of the debtor firm defaulting on the bond.",
          "Fixed Income Payments: Coupon payments are paid to investors at fixed intervals usually semi-annual and thus investors continue to earn a fixed interest income on their bond investment. This income stream attracts investors due to its steady and constant income generation, which most income investors pursue.",
          "Maturity Date: Commercial bonds have a fixed due date that indicates when the issuer would settle the face value to bondholders. The maturity period of these investments could take several years up to several decades, which gives the investor the flexibility of investment term.",
          "Liquidity: Most corporate bonds float in bond markets which mean that there is market liquidity in which the bonds can be bought or sold before maturing. However, there exists some variability across the marker in these regards together with the bond issuer.",
          "Diversification: The incorporation of corporate bonds in the investment process can help to reduce risks other than equities and government bonds. Such diversification may also enable the portfolio to level off returns and overall risk on investment.",
        ],
      },
      {
        heading: "Government Bonds",
        paragraphs: [
          "These are securities the investors offer to the government whereby they lend money to the government for a fixed period with interest being paid periodically together with the face value upon the maturity period. They are ranked among the safest securities owing to a very limited possibility of the government’s default",
        ],
      },
      {
        heading: "Major features to know about Government Bonds",
        bullets: [
          "Low Risk: Government bonds are of the safest investment opportunities because they are issued by the government, and payment is guaranteed by the credit and taxing power of the government. This security is greatly appreciated during periods of flare up in the market.",
          "Regular Interest Payments: Bondholders are paid interest frequently, usually semi-annually, thus, giving investors a constant and predictable cash flow. This makes government bonds to be suitable for the income seekers investors.",
          "Fixed Maturity Date: The bonds issued by the Government have a specific date of maturity in which the borrowed amount also referred to as face value or principal amount is paid. This leads to surety concerning the payback of the investment.",
          "Liquidity: As with most government securities, government bonds are very easy to trade in the secondary market. This also makes it easier for an investor to be able to get his money if, for instance, before the bond is due.",
          "Tax Benefits: Occasionally, interest on the government bonds is tax free for state and local; making such bonds sweet for the investors.",
          "Diversification: Government bonds as an investment mean can help to diversify an investment portfolio and decrease the overall risk and volatility.",
        ],
      },
      {
        heading: "Debt Papers",
        paragraphs: [
          "Debt papers are debt instruments that companies use when seeking to raise funds from the investors. These instruments assure the reimbursement of the principal amount, and an interest rate for a fixed tenure, making them one of the key segments of the financial markets",
        ],
      },
      {
        heading: "Major features to know about Debt Papers",
        bullets: [
          "Fixed Interest Payments: Debt papers offer investors fixed periodic income in form of interests thus it is safe to say that it offers predictable income. For this purpose, there is this feature to satisfy those who need steady returns more than anything associated with income earning capacity.",
          "Maturity Date: Every debt paper contains details of the maturity date on which the issuer of the paper returns the principal amount to the investor. This brings out the timeline for the return of the investment and this assists investors in managing their cash flows.",
          "Diverse Issuers: Debt papers can be floated by many bodies such as the government, business organizations, lending institutions, and even city municipalities. The diversity is of great importance since investors can invest in various numbers of issuers that may have different amounts of risks and credit ratings.",
          "Liquidity: Debt papers are traded in secondary markets based on the basic and conditionality of their type, which gives investors the opportunity to sell such securities and simultaneously receive the corresponding flexibility. This liquidity makes debt papers more attractive because they are traded before the maturity periods arrive.",
          "Risk Levels: Debt papers have different relative risks which are mainly dependent on the credit ratings of the issuer and kinds of security offered. There are generally government debt papers which have relatively low risk due to the fact that they are guaranteed by the government while on the extreme end we have the corporate debt papers which have relatively higher return but higher risk.",
        ],
      },
    ],
  },
  {
    slug: "unlisted-equities",
    title: "Unlisted Equities",
    category: "In House Investment Solutions",
    intro: [
      "Unlisted equity refers to the ownership in shares in companies that are privately held and not traded on public stock exchanges. These investments are usually made through using private placements which are sold directly to the company or through the secondary market among private investors.",
    ],
    points: [],
    sections: [
      {
        heading: "Major features to know about Unlisted Equity",
        bullets: [
          "Private Ownership: Investors in unlisted equity have stocks in private companies which are not quoted in the stock exchange. These companies do not offer shares to the general public through the stock exchange markets.",
          "Potential for Higher Returns: Unlisted equity can provide returns more than the listed securities in case if the company is growing very fast or, for instance, it was bought out or went through the IPO.",
          "Longer Investment Horizon: Most of the equity investments have limited liquidity as they are unlisted and hence involving a long term holding period. It may take some time for the owners to dispose of their stakes and thus they may be forced to stay for a very long time until the company achieves liquidity events via going public or being acquired.",
          "Risk and Reward Profile: Just as with the unlisted equity investments, higher returns are reaped in but accompanied by greater risks. The risks associated with investing in the stock such as poor marketability, possible lack of periodic financial statements, and master limited partnership company’s unpredictable performance.",
          "Diversification: Incorporation of unlisted equity in the investment list can be beneficial since they do not have to be aligned with other investment types like stocks or bonds.",
        ],
      },
    ],
  },
  {
    slug: "mutual-funds",
    title: "Mutual Funds",
    category: "Diversified Investment Solutions",
    intro: [
      "SMC offers distribution services of Mutual Funds through its network of branches across India. We assure you a hassle free transaction experience through our portal and mobile application. Our focus is to offer integrated solutions for your investment needs.",
      "Mutual funds allow investors to pool in their money for a diversified selection of securities, managed by a professional fund manager. Whether the objective is financial gains or convenience, mutual funds offer many benefits to its investors.",
      "Mutual funds come in many varieties, designed to meet different investor goals. Mutual funds can be broadly classified based on",
    ],
    points: [],
    sections: [
      {
        bullets: [
          "Organisation Structure – Open ended, Close ended, Interval",
          "Management of Portfolio – Actively or Passively",
          "Investment Objective – Growth, Income, Liquidity",
          "Underlying Portfolio – Equity, Debt, Hybrid, Money market instruments, Multi Asset, Index funds",
          "Thematic / solution oriented – Tax saving, Retirement benefit, Child welfare, Arbitrage",
          "Exchange Traded Funds",
          "Overseas funds",
          "Fund of Funds, FOF (Domestic and International)",
        ],
      },
    ],
  },
  {
    slug: "alternative-investment-funds",
    title: "Alternative Investment Funds",
    category: "Diversified Investment Solutions",
    intro: [
      "Alternative Investment Fund or AIF means any fund established or incorporated in India which is a privately pooled investment vehicle which collects funds from sophisticated investors, whether Indian or foreign, for investing it in accordance with a defined investment policy for the benefit of its investors.",
      "As per Securities and Exchange Board of India (Alternative Investment Funds) Regulations, 2012 Alternative Investment Funds shall seek registration in one of the three categories:",
    ],
    points: [],
    sections: [
      {
        paragraphs: [
          "Category I: These funds are invested in businesses that are new or have the potential to grow financially such as Start Ups, Small and Medium Enterprises. The government encourages investments in these ventures as they have a positive impact on the economy with regards to high output and job creation.",
          "Category II: Under this category, funds that are invested in equity securities and debt securities are included. Those funds not already under Category 1 and 3 respectively are also included. No concession is given by the government for any investment made for Category 2 AIFS",
          "Category III : Category 3 AIFs are those funds which give returns under a short period of time. These funds use complex and diverse trading strategies to achieve their goals. There is no known concession or incentive given towards these funds specifically by the government. SMC facilities the different AIFs available in the market to its investors as per the investment objective and risk profile of the investors.",
        ],
      },
    ],
  },
  {
    slug: "structured-products",
    title: "Structured Products",
    category: "Diversified Investment Solutions",
    intro: [
      "Structured Products are designed to meet unique risk-return objectives. These objectives are achieved by taking conventional underlying assets and replacing their usual returns with non-traditional payoffs from other underlying assets.",
      "A Structured Product can be seen as a product package mainly comprising underlying assets: -",
    ],
    points: [],
    sections: [
      {
        bullets: [
          "GOI bonds and Corporate bonds",
          "One or more underlying assets",
          "Financial instruments MLDs (market linked debentures) linked to these underlying assets (the derivative strategy)",
        ],
        paragraphs: ["At SMC we facilitate the structure products provided by different issuers."],
      },
    ],
  },
  {
    slug: "fixed-income",
    title: "Fixed Income (NCDs / Bonds)",
    category: "Diversified Investment Solutions",
    intro: [
      "We offer distribution services of Corporate fixed deposits, Capital gain bonds, NCD’s, GOI Taxable Bonds through our network of branches across India. We assure you a hassle free transaction experience through us. Our focus is to offer integrated solutions for your all investment needs.",
    ],
    points: [],
    sections: [
      {
        heading: "NCDs",
        paragraphs: [
          "Investors seek investment opportunities that balance liquidity and risk while providing attractive returns. Debentures are financial tools issued by a company for a specific period, offering a guaranteed interest payment to the investor. There are two types of debentures: convertible and non-convertible debentures (NCD). Non-convertible debentures (NCD) are debentures that cannot be converted into shares or equities. NCD interest rates are determined by the issuing company.",
          "NCD investment is open to individuals, banking companies, primary dealers, and other corporate bodies registered or incorporated in India, as well as unincorporated bodies.",
        ],
      },
      {
        heading: "Bonds",
        paragraphs: [
          "Investment bonds are financial assets where the issuer is indebted to the bondholders. Depending on the bond type, the authorized issuer is required to make interest payments and/or return the principal upon maturity. Simply put, a bond is a legal contract to repay borrowed funds with interest at regular intervals. Investment bonds are a method for raising capital.",
          "When you purchase a bond, whether it is a government bond, convertible bond, callable bond, or another type, you are essentially providing a loan to the issuer, which can be a corporation, government, federal agency, or other entity. Consequently, the issuer agrees to pay a fixed interest rate throughout the bond's term and to repay the principal amount of the bond at the term's end. This mechanism provides a predictable income stream for investors while enabling issuers to secure necessary funding.",
        ],
      },
      {
        heading: "Types of Bonds",
        bullets: [
          "Zero-Coupon Bonds: Issued at a discount and redeemed at the principal amount.",
          "G-Sec Bonds: Government-issued and among the safest investment options.",
          "Corporate Bonds: Issued by companies, paying interest at regular intervals.",
          "Inflation-Linked Bonds: Principal and interest payments indexed to inflation.",
          "Convertible Bonds: Can be converted into equity based on pre-specified terms.",
          "Sovereign Gold Bonds: Issued by the Government of India as a secure way to invest in digital gold.",
          "RBI Bonds: Floating Rate Savings Bonds, 2020 (Taxable) launched by the Government of India.",
        ],
      },
    ],
  },
  {
    slug: "nps",
    title: "NPS — National Pension System",
    category: "Diversified Investment Solutions",
    intro: [],
    points: [],
    sections: [
      {
        heading: "What is National Pension Scheme (NPS)",
        paragraphs: [
          "NPS (National Pension System) is a defined contribution based pension system launched by Government of India with the following objectives:",
        ],
        bullets: [
          "To provide old age income",
          "Reasonable market based returns over long run",
          "Extending old age security coverage to all citizens",
        ],
      },
      {
        paragraphs: [
          "It is based on a unique Permanent Retirement Account Number (PRAN) which is allotted to each subscriber upon joining NPS. The Government of India in exercise of their executive powers adopted 'National Pension System' (NPS) based on defined contributions in respect of all new entrants to central government services, except the armed forces, with effect from 1st January 2004. Most of the state governments have since notified a similar pension system for their new entrants. NPS accumulates savings into subscribers PRA while he/she is working and use the accumulations at retirement to procure a pension for the rest of his life.",
        ],
      },
      {
        heading: "Benefits of NPS",
        bullets: [
          "It is voluntary - A Subscriber can contribute at any point of time in a Financial Year and also change the amount he wants to set aside and save every year.",
          "It is simple - Subscriber is required to open an account with any one of the POPs (Point of Presence) or through eNPS (https://enps.nsdl.com/eNPS/).",
          "It is flexible - Subscribers can choose their own investment options and pension fund and see their money grow.",
          "It is portable - Subscribers can operate their account from anywhere, even if they change the city and/or employment.",
          "It is regulated - NPS is regulated by PFRDA, with transparent investment norms and regular monitoring and performance review of fund managers by NPS Trust.",
        ],
      },
      {
        heading: "Tax Benefits Under NPS",
        paragraphs: [
          "Tax Benefit available to Individual: Any individual who is Subscriber of NPS can claim tax benefit under Sec 80 CCD (1) with in the overall ceiling of Rs. 1.5 lac under Sec 80 CCE.",
          "Exclusive Tax Benefit to all NPS Subscribers u/s 80CCD (1B): An additional deduction for investment up to Rs. 50,000 in NPS (Tier I account) is available exclusively to NPS subscribers under subsection 80CCD (1B). This is over and above the deduction of Rs. 1.5 lakh available under section 80C of Income Tax Act. 1961.",
        ],
      },
      {
        heading: "Tax Benefits Under the Corporate Sector",
        paragraphs: [
          "Corporate Subscriber: Additional Tax Benefit is available to Subscribers under Corporate Sector, u/s 80CCD (2) of Income Tax Act. Employer's NPS contribution (for the benefit of employee) up to 10% of salary (Basic + DA), is deductible from taxable income, without any monetary limit.",
          "Corporates: Employer’s Contribution towards NPS up to 10% of salary (Basic + DA) can be deducted as ‘Business Expense’ from their Profit & Loss Account.",
        ],
      },
    ],
  },
  {
    slug: "peer-to-peer-lending",
    title: "Peer to Peer Lending",
    category: "Diversified Investment Solutions",
    intro: [
      "Peer-to-peer lending, also referred to as P2P lending, is an alternative financing method which allows individuals to avail loans from other individuals through online lending platforms. Through these platforms, borrowers who seek unsecured personal loans can get in touch with investors who are willing to lend to them with the intention of earning a higher return on their investments. The P2P lending platforms let investors go through a list of verified borrowers and their details before they lend to them.",
      "Lenders can diversify their investments by lending to multiple borrowers in small amounts. Also known as crowdfunding or social lending, P2P lending is gradually gaining popularity among borrowers and investors in India.",
    ],
    points: [],
    sections: [
      {
        heading: "How Does P2P Lending Work?",
        paragraphs: [
          "P2P lending is done through a website that connects borrowers and lenders directly. Those who want to lend money, open an account with a P2P platform as a lender. And those who require a loan register themselves as a borrower.",
          "These platforms then evaluate borrowers on various aspects. They don’t limit their evaluation to just credit scores. They perform their checks, including the borrower’s employment, income, credit history, etc. Not just that, using technology extensively, these platforms also capture borrowers’ habits through social media activities, app usage, etc.",
        ],
      },
      {
        heading: "How Is P2P Lending Regulated In India?",
        paragraphs: [
          "Since P2P lending is a form of well, lending, it comes under the Reserve Bank of India (RBI). RBI has set guidelines around how P2P lending platforms need to work. For instance, any company which wants to offer P2P lending services need to register for an NBFC-P2P license from the RBI",
        ],
      },
    ],
  },
  {
    slug: "estate-succession-planning",
    title: "Estate & Succession Planning",
    category: "Specialized Services",
    intro: [
      "Estate and Succession Planning is an integral part of Financial Planning and the foremost judicious step in securing your family’s future and fulfilling your desires during your life and after your demise from the world. Estate here means the property and the property rights that a person owns. Estate Planning is the process of making proper arrangements for the protection, preservation and provision of a person’s total assets for the benefit of his/her family.",
    ],
    points: [],
    sections: [
      {
        heading: "An Estate plan includes:",
        bullets: ["Estate management,", "Estate preservation and", "Estate legacy"],
      },
      {
        heading: "Who needs Estate Planning?",
        bullets: [
          "Business Houses, Entrepreneurs & Professionals",
          "Nuclear family or Joint family",
          "Family with no legal heir or with a special child",
          "Family with beneficiaries across the globe with different residential status",
          "NRI family with assets in India",
          "Family looking at generation skipping",
          "Multiple marriages",
          "Inheritance tax planning",
          "Muslim families",
          "Person looking to protect his/her assets against unforeseen events",
          "Person who would like to distribute his assets as per his or her wish and not as per the governed law",
        ],
      },
      {
        paragraphs: [
          "We facilitate the estate and succession planning services through our tie ups also. Following are the services we arrange for our investors:",
        ],
      },
      {
        heading: "Will",
        bullets: ["Drafting of Will", "Registration of Will", "Safe custody of Will"],
      },
      {
        heading: "Trust",
        bullets: ["Drafting of Trust Deed", "Registration of Trust", "Management of Trust as Trustee/Managing Trustee"],
      },
      {
        heading: "Document Preservation/Custodial Services",
        bullets: [
          "Safe custody of Will/Trust Deed",
          "Safe custody of property documents mentioned in a Will or held under a Trust",
        ],
      },
      {
        heading: "Executor ship Services",
        bullets: [
          "Identifying assets of the Testator",
          "Obtaining Letter of Administration/Probate from the Court",
          "Recovering dues",
          "Paying debt, duties and expenses",
          "Distributing the assets to the beneficiaries",
          "Co-ordinating the preparation of tax returns",
          "Filing final statement with the Court",
        ],
      },
    ],
  },
  {
    slug: "unclaimed-investments",
    title: "Unclaimed Investments",
    category: "Specialized Services",
    intro: [
      "Through our different tie up with the professional agencies, we assist our client in recovery of their Lost / Forgotten or scattered Investment in the following:",
    ],
    points: [],
    sections: [
      {
        bullets: [
          "Old shares",
          "Unclaimed Provident Fund",
          "Matured Insurance",
          "Bank Deposits",
          "Bonds and Other securities",
          "Mutual fund",
          "Postal savings",
        ],
      },
      {
        heading: "We arrange comprehensive services (including legal assistance) in resolution of issues relating to:",
        bullets: [
          "Conversion of physical shares to Demat",
          "Transmission of shares and other investments",
          "Unclaimed dividends /interest",
          "Debtor Recovery",
          "Loans Recovery",
          "Recovery from Builders and Developers",
          "Retrieval of Old Investment where there either documents lost or person expired.",
          "Assisting to recover unclaimed Provident Fund money",
          "Help in recovery of Unclaimed Insurance amount",
          "Assistance in recovery of fixed deposit, balance in in-operative bank account",
        ],
      },
    ],
  },
];

export function getServiceDetail(slug: string) {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}

export type ServiceIndexEntry = {
  title: string;
  category: string;
  brief: string;
  href: string;
  external?: boolean;
};

export const SERVICE_GROUPS: { title: string; entries: ServiceIndexEntry[] }[] = [
  {
    title: "In House Investment Solutions",
    entries: [
      { title: "Portfolio Management Services", category: "Wealth Creation", brief: "Sophisticated PMS strategies tailored to your risk profile.", href: "https://smcpms.com/", external: true },
      { title: "Equity / Commodity / Currency Trading", category: "Broking", brief: "Advanced broking across equity, derivatives, currency and commodity.", href: "/services/equity-commodity-trading" },
      { title: "Forex & Commodity Hedging", category: "Risk Management", brief: "Value-for-money hedging for clients with FX exposure.", href: "/services/forex-and-commodity-hedging" },
      { title: "NRI Services", category: "Global Indians", brief: "Repatriable & non-repatriable investing for NRIs and OCIs.", href: "/services/nri-services" },
      { title: "FPI Services", category: "Global Institutions", brief: "GIFT City IFSC access for foreign investors in India.", href: "/services/fpi-services" },
      { title: "Real Estate Advisory", category: "Real Assets", brief: "Professionally managed real-estate advisory and mortgage guidance.", href: "https://www.smcrealty.com/", external: true },
      { title: "IPO Opportunities in Equity and Debt", category: "Primary Markets", brief: "Public-issue distribution through our nationwide branch network.", href: "/services/ipos" },
      { title: "AIF Cat III – GIFT City", category: "Alternatives", brief: "Low-volatility capital appreciation via a GIFT City AIF.", href: "https://smcifscaif.com/", external: true },
      { title: "Govt. & Corporate Bonds and Debt Papers", category: "Fixed Income", brief: "Stable income via government securities and corporate debt.", href: "/services/govt-corporate-bonds-debt-papers" },
      { title: "Unlisted Equities", category: "Pre-IPO", brief: "Early access to unlisted shares before they list.", href: "/services/unlisted-equities" },
    ],
  },
  {
    title: "Diversified Investment Solutions (Third-Party Offerings)",
    entries: [
      { title: "Mutual Funds", category: "Funds", brief: "Goal-based fund portfolios with SIP tracking and reviews.", href: "/services/mutual-funds" },
      { title: "Alternative Investment Funds", category: "Alternatives", brief: "Category I / II / III AIFs matched to your risk profile.", href: "/services/alternative-investment-funds" },
      { title: "Structured Products", category: "Custom Payoffs", brief: "Custom risk-return payoffs via market-linked debentures.", href: "/services/structured-products" },
      { title: "Risk Management Services (Insurance)", category: "Insurance", brief: "Direct insurance broking for life and general cover.", href: "https://www.smcinsurance.com/", external: true },
      { title: "Fixed Income (NCDs / Bonds)", category: "Fixed Income", brief: "Company FDs, capital-gain bonds and listed NCDs.", href: "/services/fixed-income" },
      { title: "NPS — National Pension System", category: "Retirement", brief: "Retirement saving with extra tax benefits.", href: "/services/nps" },
      { title: "Peer to Peer Lending", category: "Alternatives", brief: "RBI-regulated P2P lending for monthly income.", href: "/services/peer-to-peer-lending" },
    ],
  },
  {
    title: "Specialized Services",
    entries: [
      { title: "Estate & Succession Planning", category: "Legacy", brief: "Wills, trusts and smooth wealth transfer.", href: "/services/estate-succession-planning" },
      { title: "Credit Solutions & Financing Services", category: "Credit", brief: "End-to-end assistance across the loan process.", href: "https://www.indiakeloan.com/", external: true },
      { title: "Unclaimed Investments", category: "Recovery", brief: "Recovery of lost shares, dividends, PF and insurance.", href: "/services/unclaimed-investments" },
      { title: "Debt Syndication", category: "Corporate", brief: "Fund raising through debt routes.", href: "https://smccapitals.com/", external: true },
      { title: "Investment Banking Services", category: "Corporate", brief: "Public issues, restructuring and capital advisory.", href: "https://smccapitals.com/", external: true },
      { title: "M&A / PE Advisory", category: "Corporate", brief: "M&A and private-equity deal support.", href: "https://smccapitals.com/", external: true },
    ],
  },
];
