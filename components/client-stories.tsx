"use client";

import type { CarouselItem } from "@/components/ui/connected-carousel";
import { CalendlyCarousel } from "@/components/ui/connected-carousel";

// Testimonials taken verbatim from https://www.smcprivatewealth.com/ (Client Testimonials).
// First four entries have no photo on the live site (generic avatar),
// so they intentionally omit images and render a clean user-icon placeholder instead.
const STORIES: CarouselItem[] = [
  {
    id: "geroge-mathew",
    stat: "Geroge Mathew",
    quote:
      "I am very happy to inform you that I am fully satisfied with your services. Glad to be associated with you and your company SMC wealth.",
    author: "Geroge Mathew",
    role: "Business Person — Delhi, India",
    alt: "Geroge Mathew",
  },
  {
    id: "kc-gupta",
    stat: "KC Gupta",
    quote:
      "I want to thanks for handling my portfolio through SMC Growth PMS strategy.It has been a wonderful experience so far and looking forward to the same in future also. Wishing SMC wealth team, a great success for handling investor’s portfolio successfully.",
    author: "KC Gupta",
    role: "Chartered Accountant — Delhi, India",
    alt: "KC Gupta",
  },
  {
    id: "anamika-aggarwal",
    stat: "Anamika Aggarwal",
    quote:
      "Highly Recommend smart investment strategies and stellar results at SMC wealth consistently delivers value through insightful financial planning. Their dedication to maximizing returns while minimizing risks is truly commendable. Highly satisfied.",
    author: "Anamika Aggarwal",
    role: "Sr Architect - IT Professional — Ghaziabad, India",
    alt: "Anamika Aggarwal",
  },
  {
    id: "poonam-bansal",
    stat: "Poonam Bansal",
    quote:
      "Proactive, efficient, and results-driven. A+ client service and outstanding investment strategies. Advisors has consistently delivered on promises, providing a sense of security in an ever-changing market. Grateful for their dedication keeping my financial well-being.",
    author: "Poonam Bansal",
    role: "Home maker — Delhi, India",
    alt: "Poonam Bansal",
  },
  {
    id: "jagdev-singh-bhatty",
    stat: "Jagdev Singh Bhatty",
    quote:
      "Incredible wealth management experience. The team at SMC Pvt. Wealth provides top-notch service. Their insightful investment advice has yielded remarkable results. Thank you for your dedication to my financial success",
    author: "Jagdev Singh Bhatty",
    role: "Business Person — Mumbai, India",
    defaultImage: "/images/testimonials/jagdev-singh-bhatty.jpg",
    selectedImage: "/images/testimonials/jagdev-singh-bhatty.jpg",
    alt: "Jagdev Singh Bhatty",
  },
  {
    id: "sanjay-rathod",
    stat: "Sanjay Rathod",
    quote:
      "Outstanding personalized solutions. Advisors at SMC understands my unique financial goals and tailor strategies accordingly. Their commitment to client success is evident in every interaction. A reliable partner for long-term wealth growth.",
    author: "Sanjay Rathod",
    role: "Business Development — Mumbai, India",
    defaultImage: "/images/testimonials/sanjay-rathod.jpg",
    selectedImage: "/images/testimonials/sanjay-rathod.jpg",
    alt: "Sanjay Rathod",
  },
  {
    id: "hitesh-shah",
    stat: "Hitesh Shah",
    quote:
      "Advisors at SMC Pvt. Wealth has been reliable and well-informed. Their ethical approach, communications and dynamic planning is encouraging. A trustworthy people in a financial journey.",
    author: "Hitesh Shah",
    role: "Business Person — Mumbai, India",
    defaultImage: "/images/testimonials/hitesh-shah.jpg",
    selectedImage: "/images/testimonials/hitesh-shah.jpg",
    alt: "Hitesh Shah",
  },
  {
    id: "dushyant-singh",
    stat: "Dushyant Singh",
    quote:
      "Exceptional wealth management services. The team expertise and personalized approach to investments have significantly boosted my financial portfolio. Grateful for the excellent client service and tailored strategies. Highly recommend",
    author: "Dushyant Singh",
    role: "Business Person — Mumbai, India",
    defaultImage: "/images/testimonials/dushyant-singh.jpg",
    selectedImage: "/images/testimonials/dushyant-singh.jpg",
    alt: "Dushyant Singh",
  },
];

export function ClientStories() {
  return (
    <section
      aria-labelledby="client-stories-heading"
      className="relative isolate overflow-hidden border-t border-[#e8e7df] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 text-center sm:px-10 lg:px-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
          Client Testimonials
        </p>
        <h2
          id="client-stories-heading"
          className="mx-auto mt-3 max-w-2xl text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#082b4c] sm:text-4xl"
        >
          What our clients say.
        </h2>
      </div>
      <CalendlyCarousel
        items={STORIES}
        autoPlayInterval={6000}
        pauseOnHover
        aria-label="Client testimonials carousel"
      />
    </section>
  );
}
