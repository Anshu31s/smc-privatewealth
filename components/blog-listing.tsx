"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog";

const topics = ["Investment", "Market insights", "Market insights", "Financial planning"];
const categories = ["All articles", "Investment", "Market insights", "Financial planning"];

export function BlogListing({ onCoverage }: { onCoverage: () => void }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All articles");
  const posts = BLOG_POSTS.filter((post, i) =>
    (category === "All articles" || topics[i] === category) &&
    `${post.title} ${post.excerpt} ${topics[i]}`.toLowerCase().includes(query.toLowerCase().trim()),
  );

  return (
    <main className="blog-page text-[#08283e] bg-[#fff] [&_button:focus-visible]:[outline:2px_solid_#b69a50] [&_button:focus-visible]:outline-offset-[5px] [&_a:focus-visible]:[outline:2px_solid_#b69a50] [&_a:focus-visible]:outline-offset-[5px]">
      <header className="blog-hero relative min-h-[355px] grid place-items-center overflow-hidden bg-[#08283e] text-[white] text-center [&_.blog-eyebrow]:text-[#e5ca83] [&_h1]:text-[clamp(34px,_4vw,_58px)] [&_h1]:font-normal [&_h1]:leading-[1.15] [&_h1]:tracking-[-.035em] [&_h1]:m-[18px_0] [&_p]:text-[15px] [&_p]:text-[#e0e5e8] [&_nav]:flex [&_nav]:justify-center [&_nav]:gap-[14px] [&_nav]:mt-[32px] [&_nav]:text-[11px] [&_nav]:text-[#d4dce1] [&_nav_span:last-child]:text-[#e5ca83] max-[760px]:min-h-[300px] max-[760px]:[&_p]:max-w-[300px] max-[760px]:[&_p]:m-[auto] max-[760px]:[&_p]:leading-[1.7]">
        <Image src="/images/home-slider2.jpg" alt="" fill sizes="100vw" preload className="blog-hero-image object-cover [object-position:center_43%] opacity-[.25] filter-[saturate(.35)]" />
        <div className="blog-hero-content relative p-[64px_24px_45px] max-[760px]:p-[45px_22px]">
          <span className="blog-eyebrow text-[10px] tracking-[.23em] font-semibold">SMC PRIVATE WEALTH · JOURNAL</span>
          <h1>Ideas. Insights. Perspective.</h1>
          <p>A considered view on markets, investing and your financial future.</p>
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/media">Media</Link><span>/</span><span aria-current="page">Blog</span></nav>
        </div>
      </header>

      <div className="blog-tabs flex justify-center gap-[42px] [border-bottom:1px_solid_#e4e6e6] [&_>_*]:inline-flex [&_>_*]:items-center [&_>_*]:gap-[15px] [&_>_*]:p-[23px_0] [&_>_*]:text-[11px] [&_>_*]:uppercase [&_>_*]:tracking-[.16em] [&_button]:text-[#6d7b84] [&_button]:cursor-pointer [&_>_span]:[border-bottom:2px_solid_#b69a50]" aria-label="Media sections">
        <button onClick={onCoverage}>Coverage <ArrowUpRight size={14} /></button>
        <span aria-current="page">Blog <span className="blog-dot w-[5px] h-[5px] rounded-[50%] bg-[#b69a50]" /></span>
      </div>

      <div className="blog-layout max-w-[1200px] p-[80px_40px_100px] m-[auto] grid grid-cols-[255px_minmax(0,_1fr)] gap-[65px] max-[950px]:gap-[35px] max-[950px]:grid-cols-[215px_minmax(0,_1fr)] max-[950px]:p-[55px_25px_75px] max-[760px]:flex max-[760px]:flex-col max-[760px]:p-[35px_22px_60px] max-[760px]:gap-[35px]">
        <aside className="blog-sidebar max-[760px]:[&_.blog-side-section]:hidden max-[760px]:[&_.blog-advice]:hidden max-[760px]:[&_.blog-side-section:first-of-type]:block max-[760px]:[&_.blog-side-section:first-of-type]:mt-[25px] max-[760px]:[&_.blog-side-section:first-of-type_h2]:hidden" aria-label="Explore articles">
          <div className="blog-search flex items-center [border-bottom:1px_solid_#9aa7af] p-[0_0_13px] gap-[10px] [&_input]:min-w-[0] [&_input]:w-[100%] [&_input]:outline-none [&_input]:text-[13px] [&_input]:bg-[transparent] [&:focus-within]:[outline:2px_solid_#b69a50] [&:focus-within]:outline-offset-[6px]">
            <input aria-label="Search articles" placeholder="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} type="search" />
            <Search size={19} aria-hidden="true" />
          </div>
          <section className="blog-side-section mt-[43px] [&_h2]:text-[19px] [&_h2]:font-medium [&_h2]:tracking-[-.02em] [&_h2]:mb-[20px]">
            <h2>Categories</h2>
            <div className="blog-categories grid gap-[15px] [&_button]:flex [&_button]:justify-between [&_button]:text-left [&_button]:text-[13px] [&_button]:text-[#63717b] [&_button]:cursor-pointer [&_button[aria-pressed=true]]:text-[#9b792d] [&_button:hover]:text-[#9b792d] [&_button_span:last-child]:text-[10px] max-[760px]:flex max-[760px]:gap-[8px] max-[760px]:flex-wrap max-[760px]:[&_button]:[border:1px_solid_#dfe4e6] max-[760px]:[&_button]:p-[8px_10px] max-[760px]:[&_button]:gap-[10px] max-[760px]:[&_button]:text-[11px] max-[760px]:[&_button[aria-pressed=true]]:bg-[#f5f1e7] max-[760px]:[&_button[aria-pressed=true]]:border-[#c8b77c]">{categories.map((name) => (
              <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
                <span>{name}</span><span>{name === "All articles" ? "04" : `0${topics.filter((topic) => topic === name).length}`}</span>
              </button>
            ))}</div>
          </section>
          <section className="blog-side-section mt-[43px] [&_h2]:text-[19px] [&_h2]:font-medium [&_h2]:tracking-[-.02em] [&_h2]:mb-[20px]">
            <h2>Latest posts</h2>
            <div className="blog-latest grid gap-[21px] [&_a]:grid [&_a]:grid-cols-[76px_1fr] [&_a]:gap-[13px] [&_a]:items-center [&_small]:block [&_small]:text-[9px] [&_small]:text-[#7d858a] [&_small]:mb-[5px] [&_strong]:text-[12px] [&_strong]:leading-[1.5] [&_strong]:font-medium [&_strong]:[display:-webkit-box] [&_strong]:[-webkit-line-clamp:2] [&_strong]:[-webkit-box-orient:vertical] [&_strong]:overflow-hidden">{BLOG_POSTS.slice(0, 3).map((post, i) => (
              <a key={post.title} href={`#article-${i}`}>
                <span className="blog-latest-image relative h-[65px] bg-[#f5f6f6]"><Image src={post.image} alt="" fill sizes="76px" className="blog-contain object-contain [transition:transform_.4s] motion-reduce:transition-none" /></span>
                <span><small>{post.date}</small><strong>{post.title}</strong></span>
              </a>
            ))}</div>
          </section>
          <section className="blog-advice mt-[43px] bg-[#08283e] p-[30px_25px] text-[white] [&_.blog-eyebrow]:text-[#d1b971] [&_.blog-eyebrow]:text-[8px] [&_.blog-eyebrow]:tracking-[.17em] [&_h2]:text-[27px] [&_h2]:leading-[1.2] [&_h2]:font-normal [&_h2]:m-[17px_0] [&_p]:text-[#c1ccd3] [&_p]:text-[12px] [&_p]:leading-[1.8] [&_a]:flex [&_a]:justify-between [&_a]:[border-bottom:1px_solid_#6c7a81] [&_a]:pb-[10px] [&_a]:mt-[25px] [&_a]:text-[12px]">
            <span className="blog-eyebrow text-[10px] tracking-[.23em] font-semibold">A PERSONAL PERSPECTIVE</span>
            <h2>Your ambitions.<br />Our expertise.</h2>
            <p>Start a conversation about your wealth journey.</p>
            <Link href="/contact-us">Get in touch <ArrowUpRight size={17} /></Link>
          </section>
          <section className="blog-side-section mt-[43px] [&_h2]:text-[19px] [&_h2]:font-medium [&_h2]:tracking-[-.02em] [&_h2]:mb-[20px]">
            <h2>Explore topics</h2>
            <div className="blog-tags flex flex-wrap gap-[8px] [&_button]:[border:1px_solid_#dfe4e6] [&_button]:p-[6px_12px] [&_button]:text-[10px] [&_button]:text-[#65737b] [&_button]:cursor-pointer [&_button:hover]:bg-[#f4f1e8]">{["Investment", "Equity", "Markets", "Financial planning", "Funds"].map((tag) => <button key={tag} onClick={() => { setCategory("All articles"); setQuery(tag === "Markets" ? "market" : tag); }}>{tag}</button>)}</div>
          </section>
        </aside>

        <section className="blog-feed" aria-label="Blog articles">
          <div className="blog-feed-heading flex justify-between text-[10px] tracking-[.16em] text-[#77838a] mb-[22px] [&_span:last-child]:tracking-[0]"><span>THE WEALTH JOURNAL</span><span aria-live="polite">{posts.length} article{posts.length === 1 ? "" : "s"}</span></div>
          {posts.length === 0 && <div className="blog-empty p-[60px_20px] bg-[#f6f7f7] text-center [&_h2]:text-[25px] [&_p]:m-[15px_0] [&_p]:text-[14px] [&_button]:inline-flex [&_button]:items-center [&_button]:gap-[12px] [&_button]:cursor-pointer"><h2>No articles found</h2><p>Try another search or explore all our articles.</p><button onClick={() => { setQuery(""); setCategory("All articles"); }}>Clear filters <X size={16} /></button></div>}
          {posts.map((post) => {
            const i = BLOG_POSTS.indexOf(post);
            const [day, month, year] = post.date.split(" ");
            return <article key={post.title} id={`article-${i}`} className="blog-article pb-[42px] [border-bottom:1px_solid_#e3e6e7] mb-[45px] scroll-mt-[100px] [&_h2]:text-[clamp(25px,_2.6vw,_35px)] [&_h2]:font-normal [&_h2]:leading-[1.22] [&_h2]:tracking-[-.03em] [&_h2]:m-[13px_0_17px] [&_h2_a:hover]:text-[#9b792d] [&_p]:text-[14px] [&_p]:leading-[1.95] [&_p]:text-[#6c7881] max-[760px]:mb-[30px] max-[760px]:pb-[30px]">
              <a href={post.href} target="_blank" rel="noreferrer" className="blog-article-image block relative [aspect-ratio:1.95] bg-[#f5f7f7] overflow-hidden [&:hover_.blog-contain]:transform-[scale(1.025)] max-[760px]:[aspect-ratio:1.8]" aria-label={`Read ${post.title}`}>
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 760px) 90vw, 65vw" className="blog-contain object-contain [transition:transform_.4s] motion-reduce:transition-none" />
                <span className="blog-date absolute top-[0] left-[0] flex flex-col items-center min-w-[65px] p-[13px_12px] bg-[#08283eea] text-[white] [&_strong]:text-[25px] [&_strong]:font-normal [&_strong]:leading-[1.1] [&_span]:text-[12px] [&_span]:mt-[3px] [&_small]:text-[9px] [&_small]:text-[#c8d0d5] [&_small]:mt-[5px] max-[760px]:min-w-[50px] max-[760px]:p-[9px] max-[760px]:[&_strong]:text-[21px]"><strong>{day.replace(/\D/g, "")}</strong><span>{month.slice(0, 3)}</span><small>{year}</small></span>
              </a>
              <div className="blog-meta flex items-center gap-[12px] mt-[27px] text-[10px] tracking-[.06em] text-[#7a8185] [&_span:first-child]:text-[#9b792d] max-[760px]:flex-wrap"><span>{topics[i]}</span><span className="blog-meta-line w-[19px] h-[1px] bg-[#bdc5ca]" /><span>SMC Private Wealth</span></div>
              <h2><a href={post.href} target="_blank" rel="noreferrer">{post.title}</a></h2>
              <p>{post.excerpt.replace(/\s+\S+$/, "")}…</p>
              <a href={post.href} target="_blank" rel="noreferrer" className="blog-read-more inline-flex items-center gap-[24px] mt-[23px] text-[11px] uppercase tracking-[.12em] [&:hover]:text-[#9b792d]">Read article <ArrowRight size={19} /></a>
            </article>;
          })}
          {posts.length > 0 && <div className="blog-endnote text-[12px] text-[#7a8185] text-center">A perspective for every stage of your wealth journey.</div>}
        </section>
      </div>
    </main>
  );
}
