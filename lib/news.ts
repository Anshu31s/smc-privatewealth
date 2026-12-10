export type NewsItem = {
  category: string;
  date: string;
  outlet: string;
  title: string;
  excerpt: string;
  href: string;
  image: string;
};

// All items taken verbatim from https://www.smcprivatewealth.com/ ("Our Latest News").
export const ALL_NEWS: NewsItem[] = [
  {
    category: "Interview",
    date: "23rd October 2023",
    outlet: "Entrepreneur First Magazine",
    title:
      "Leading the Way in Real Estate: An Exclusive Interview with DR. D.K Aggarwal, Chairman and Director of SMC Real Estate Advisors",
    excerpt:
      "In an exclusive interview of Entrepreneur First Magazine with Dr. D.K Aggarwal, Chairman of SMC Real Estate Advisors....",
    image: "/images/media/1725365959.jpg",
    href: "https://entrepreneuronemedia.com/interviews/leading-the-way-in-real-estate-an-exclusive-interview-with-dr-d-k-aggarwal-chairman-and-director-of-smc-real-estate-advisors/",
  },
  {
    category: "Markets",
    date: "23rd April 2023",
    outlet: "The Economic Times",
    title:
      "ETMarkets Fund Manager Talk: This fund manager recommends balanced portfolio of equity, debt for FY24",
    excerpt:
      "In the backdrop of the volatile global markets and general elections in India next year, rather than being skewed towards one asset class....",
    image: "/images/media/1725363303.jpg",
    href: "https://economictimes.indiatimes.com/markets/expert-view/etmarkets-fund-manager-talk-this-fund-manager-recommends-balanced-portfolio-of-equity-debt-for-fy24/articleshow/99719725.cms",
  },
  {
    category: "Real Estate",
    date: "15th June 2020",
    outlet: "Moneycontrol",
    title:
      "SMC Realty drives real estate deals through virtual site visits during lockdown",
    excerpt:
      "The lockdown and resulting isolation of people in their homes has made spacious living a desire and made people realise that owning a house is far better than rented....",
    image: "/images/media/1725362854.jpg",
    href: "https://www.moneycontrol.com/news/business/real-estate/smc-realty-drives-real-estate-deals-through-virtual-site-visits-during-lockdown-5406051.html",
  },
  {
    category: "Markets",
    date: "17th May 2018",
    outlet: "The Week",
    title: "Karnataka election outcome, Q4 results to guide equity indices",
    excerpt:
      "Domestic political cues, particularly the outcome of the assembly election in Karnataka, along with the fourth quarter earning results are expected to influence the....",
    image: "/images/media/1725363143.jpg",
    href: "https://www.theweek.in/news/biz-tech/2018/05/13/karnataka-election-outcome-q4-results-to-guide-equity-indices.html",
  },
  {
    category: "Markets",
    date: "25th May 2017",
    outlet: "The Statesman",
    title:
      "Sensex, Nifty mount new peaks, investors bullish on robust earnings.",
    excerpt:
      "Amidst cross-border tensions with Pakistan and geo-political worries, the Indian equity markets closed the week's trade in a celebratory moo....",
    image: "/images/media/1725363017.jpg",
    href: "https://www.thestatesman.com/business/sensex-nifty-mount-new-peaks-investors-bullish-on-robust-earnings-1495880684.html",
  },
  {
    category: "Markets",
    date: "26th January 2015",
    outlet: "The Economic Times",
    title:
      "Sensex Nifty likely to see 15-20 per upside in next 1 year D K Aggarwal SMC Investments and Advisors",
    excerpt:
      "What is your Sensex/Nifty target for the next one year? Any specific triggers which can take the markets higher? (earnings/RBI policy) ....",
    image: "/images/media/1725366406.jpg",
    href: "https://economictimes.indiatimes.com/opinion/interviews/sensex-nifty-likely-to-see-15-20-upside-in-next-1-year-d-k-aggarwal-smc-investments-and-advisors/articleshow/47563534.cms",
  },
  {
    category: "Companies",
    date: "21st January 2013",
    outlet: "Business Standard",
    title: "Pantaloon's woes: High debt, slow sales",
    excerpt:
      "Pantaloon Retail's problems could escalate, if it fails to raise resources quickly to pare debt, say analysts tracking the company. Amid slowing sales and sagging cash flows, tackling the mounting debt burden is.....",
    image: "/images/media/1725363634.jpg",
    href: "https://www.business-standard.com/article/companies/pantaloon-s-woes-high-debt-slow-sales-112040700032_1.html",
  },
  {
    category: "Gold",
    date: "22nd November 2012",
    outlet: "Rediff Money",
    title: "Gold prices may rise 20 per on Dhanteras, say jewellers",
    excerpt:
      "Gold prices may jump further by 20 per cent to touch Rs 32,500 per 10 gram in New Delhi on 'Dhanteras', a day considered auspicious for buying....",
    image: "/images/media/1725363451.jpg",
    href: "https://m.rediff.com/money/report/gold-prices-may-rise-20-per-cent-on-dhanteras-say-jewellers/20121109.htm",
  },
  {
    category: "FII Flows",
    date: "11th August 2011",
    outlet: "The Hindu BusinessLine",
    title:
      "Countries like India will continue to get $15-20 b of FII inflows: SMC Investments",
    excerpt:
      "Even as global equity markets try to recover from Standard & Poor's blow of lowering the US's credit rating, they are still fearful whether the rally will sustain. Developments in the US and the European Union (EU)...",
    image: "/images/media/1725365513.jpg",
    href: "https://www.thehindubusinessline.com/markets/stock-markets/Countries-like-India-will-continue-to-get-15-20-b-of-FII-inflows-SMC-Investments/article20321049.ece",
  },
];
