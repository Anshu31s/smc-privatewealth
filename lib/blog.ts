export type BlogPost = {
  title: string;
  date: string;
  excerpt: string;
  image: string;
  href: string;
};

// Items taken verbatim from https://www.smcprivatewealth.com/media/blog.
export const BLOG_POSTS: BlogPost[] = [
  {
    title: "Why Uncertainty Calls For Balanced Funds And International Funds",
    date: "11th August 2022",
    excerpt:
      "Equity as an asset class is very well known for its high volatility, which is why most investors tend to refrain from equities or allocate low capital to equities, despite having this asset class's higher long-term",
    image: "/images/media/1725360819.jpg",
    href: "https://www.smcprivatewealth.com/media/blog",
  },
  {
    title: "Inflation Equity Markets Risks & Returns",
    date: "3rd June 2022",
    excerpt:
      "Central banks across world have started pressing the panic button by increasing interest rates resulting into markets across the globe to witness tremendous volatility. Besides, intermittent resurgences of the virus in",
    image: "/images/media/1725361698.jpg",
    href: "https://www.smcprivatewealth.com/media/blog",
  },
  {
    title: "Market Firm Despite Omicron Volatility",
    date: "5th January 2022",
    excerpt:
      "Stock markets across the globe are a little volatile as the threat of the Omicron variant tempered the Soptimism among the investors. Despite recent volatility, we believe that investors who are looking for long term",
    image: "/images/media/1725361472.jpg",
    href: "https://www.smcprivatewealth.com/media/blog",
  },
  {
    title:
      "Financial Planning is the Process of Meeting Your Financial Goals Through the Disciplined Management of Your Finances",
    date: "3rd January 2020",
    excerpt:
      "Financial Planning is the process of meeting your financial goals through the disciplined management of your finances. It provides a comprehensive, ongoing process that helps you achieve your goals and understand how",
    image: "/images/media/1725362552.jpg",
    href: "https://www.smcprivatewealth.com/media/blog",
  },
];
