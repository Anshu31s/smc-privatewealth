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
    <main className="blog-page [color:#08283e] [background:#fff] [&_button:focus-visible]:[outline:2px_solid_#b69a50] [&_button:focus-visible]:[outline-offset:5px] [&_a:focus-visible]:[outline:2px_solid_#b69a50] [&_a:focus-visible]:[outline-offset:5px]">
      <header className="blog-hero [position:relative] [min-height:355px] [display:grid] [place-items:center] [overflow:hidden] [background:#08283e] [color:white] [text-align:center] [&_.blog-eyebrow]:[color:#e5ca83] [&_h1]:[font-size:clamp(34px,_4vw,_58px)] [&_h1]:[font-weight:400] [&_h1]:[line-height:1.15] [&_h1]:[letter-spacing:-.035em] [&_h1]:[margin:18px_0] [&_p]:[font-size:15px] [&_p]:[color:#e0e5e8] [&_nav]:[display:flex] [&_nav]:[justify-content:center] [&_nav]:[gap:14px] [&_nav]:[margin-top:32px] [&_nav]:[font-size:11px] [&_nav]:[color:#d4dce1] [&_nav_span:last-child]:[color:#e5ca83] max-[760px]:[min-height:300px] max-[760px]:[&_p]:[max-width:300px] max-[760px]:[&_p]:[margin:auto] max-[760px]:[&_p]:[line-height:1.7]">
        <Image src="/images/home-slider2.jpg" alt="" fill sizes="100vw" preload className="blog-hero-image [object-fit:cover] [object-position:center_43%] [opacity:.25] [filter:saturate(.35)]" />
        <div className="blog-hero-content [position:relative] [padding:64px_24px_45px] max-[760px]:[padding:45px_22px]">
          <span className="blog-eyebrow [font-size:10px] [letter-spacing:.23em] [font-weight:600]">SMC PRIVATE WEALTH · JOURNAL</span>
          <h1>Ideas. Insights. Perspective.</h1>
          <p>A considered view on markets, investing and your financial future.</p>
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/media">Media</Link><span>/</span><span aria-current="page">Blog</span></nav>
        </div>
      </header>

      <div className="blog-tabs [display:flex] [justify-content:center] [gap:42px] [border-bottom:1px_solid_#e4e6e6] [&_>_*]:[display:inline-flex] [&_>_*]:[align-items:center] [&_>_*]:[gap:15px] [&_>_*]:[padding:23px_0] [&_>_*]:[font-size:11px] [&_>_*]:[text-transform:uppercase] [&_>_*]:[letter-spacing:.16em] [&_button]:[color:#6d7b84] [&_button]:[cursor:pointer] [&_>_span]:[border-bottom:2px_solid_#b69a50]" aria-label="Media sections">
        <button onClick={onCoverage}>Coverage <ArrowUpRight size={14} /></button>
        <span aria-current="page">Blog <span className="blog-dot [width:5px] [height:5px] [border-radius:50%] [background:#b69a50]" /></span>
      </div>

      <div className="blog-layout [max-width:1200px] [padding:80px_40px_100px] [margin:auto] [display:grid] [grid-template-columns:255px_minmax(0,_1fr)] [gap:65px] max-[950px]:[gap:35px] max-[950px]:[grid-template-columns:215px_minmax(0,_1fr)] max-[950px]:[padding:55px_25px_75px] max-[760px]:[display:flex] max-[760px]:[flex-direction:column] max-[760px]:[padding:35px_22px_60px] max-[760px]:[gap:35px]">
        <aside className="blog-sidebar max-[760px]:[&_.blog-side-section]:[display:none] max-[760px]:[&_.blog-advice]:[display:none] max-[760px]:[&_.blog-side-section:first-of-type]:[display:block] max-[760px]:[&_.blog-side-section:first-of-type]:[margin-top:25px] max-[760px]:[&_.blog-side-section:first-of-type_h2]:[display:none]" aria-label="Explore articles">
          <div className="blog-search [display:flex] [align-items:center] [border-bottom:1px_solid_#9aa7af] [padding:0_0_13px] [gap:10px] [&_input]:[min-width:0] [&_input]:[width:100%] [&_input]:[outline:none] [&_input]:[font-size:13px] [&_input]:[background:transparent] [&:focus-within]:[outline:2px_solid_#b69a50] [&:focus-within]:[outline-offset:6px]">
            <input aria-label="Search articles" placeholder="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} type="search" />
            <Search size={19} aria-hidden="true" />
          </div>
          <section className="blog-side-section [margin-top:43px] [&_h2]:[font-size:19px] [&_h2]:[font-weight:500] [&_h2]:[letter-spacing:-.02em] [&_h2]:[margin-bottom:20px]">
            <h2>Categories</h2>
            <div className="blog-categories [display:grid] [gap:15px] [&_button]:[display:flex] [&_button]:[justify-content:space-between] [&_button]:[text-align:left] [&_button]:[font-size:13px] [&_button]:[color:#63717b] [&_button]:[cursor:pointer] [&_button[aria-pressed=true]]:[color:#9b792d] [&_button:hover]:[color:#9b792d] [&_button_span:last-child]:[font-size:10px] max-[760px]:[display:flex] max-[760px]:[gap:8px] max-[760px]:[flex-wrap:wrap] max-[760px]:[&_button]:[border:1px_solid_#dfe4e6] max-[760px]:[&_button]:[padding:8px_10px] max-[760px]:[&_button]:[gap:10px] max-[760px]:[&_button]:[font-size:11px] max-[760px]:[&_button[aria-pressed=true]]:[background:#f5f1e7] max-[760px]:[&_button[aria-pressed=true]]:[border-color:#c8b77c]">{categories.map((name) => (
              <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
                <span>{name}</span><span>{name === "All articles" ? "04" : `0${topics.filter((topic) => topic === name).length}`}</span>
              </button>
            ))}</div>
          </section>
          <section className="blog-side-section [margin-top:43px] [&_h2]:[font-size:19px] [&_h2]:[font-weight:500] [&_h2]:[letter-spacing:-.02em] [&_h2]:[margin-bottom:20px]">
            <h2>Latest posts</h2>
            <div className="blog-latest [display:grid] [gap:21px] [&_a]:[display:grid] [&_a]:[grid-template-columns:76px_1fr] [&_a]:[gap:13px] [&_a]:[align-items:center] [&_small]:[display:block] [&_small]:[font-size:9px] [&_small]:[color:#7d858a] [&_small]:[margin-bottom:5px] [&_strong]:[font-size:12px] [&_strong]:[line-height:1.5] [&_strong]:[font-weight:500] [&_strong]:[display:-webkit-box] [&_strong]:[-webkit-line-clamp:2] [&_strong]:[-webkit-box-orient:vertical] [&_strong]:[overflow:hidden]">{BLOG_POSTS.slice(0, 3).map((post, i) => (
              <a key={post.title} href={`#article-${i}`}>
                <span className="blog-latest-image [position:relative] [height:65px] [background:#f5f6f6]"><Image src={post.image} alt="" fill sizes="76px" className="blog-contain [object-fit:contain] [transition:transform_.4s] motion-reduce:[transition:none]" /></span>
                <span><small>{post.date}</small><strong>{post.title}</strong></span>
              </a>
            ))}</div>
          </section>
          <section className="blog-advice [margin-top:43px] [background:#08283e] [padding:30px_25px] [color:white] [&_.blog-eyebrow]:[color:#d1b971] [&_.blog-eyebrow]:[font-size:8px] [&_.blog-eyebrow]:[letter-spacing:.17em] [&_h2]:[font-size:27px] [&_h2]:[line-height:1.2] [&_h2]:[font-weight:400] [&_h2]:[margin:17px_0] [&_p]:[color:#c1ccd3] [&_p]:[font-size:12px] [&_p]:[line-height:1.8] [&_a]:[display:flex] [&_a]:[justify-content:space-between] [&_a]:[border-bottom:1px_solid_#6c7a81] [&_a]:[padding-bottom:10px] [&_a]:[margin-top:25px] [&_a]:[font-size:12px]">
            <span className="blog-eyebrow [font-size:10px] [letter-spacing:.23em] [font-weight:600]">A PERSONAL PERSPECTIVE</span>
            <h2>Your ambitions.<br />Our expertise.</h2>
            <p>Start a conversation about your wealth journey.</p>
            <Link href="/contact-us">Get in touch <ArrowUpRight size={17} /></Link>
          </section>
          <section className="blog-side-section [margin-top:43px] [&_h2]:[font-size:19px] [&_h2]:[font-weight:500] [&_h2]:[letter-spacing:-.02em] [&_h2]:[margin-bottom:20px]">
            <h2>Explore topics</h2>
            <div className="blog-tags [display:flex] [flex-wrap:wrap] [gap:8px] [&_button]:[border:1px_solid_#dfe4e6] [&_button]:[padding:6px_12px] [&_button]:[font-size:10px] [&_button]:[color:#65737b] [&_button]:[cursor:pointer] [&_button:hover]:[background:#f4f1e8]">{["Investment", "Equity", "Markets", "Financial planning", "Funds"].map((tag) => <button key={tag} onClick={() => { setCategory("All articles"); setQuery(tag === "Markets" ? "market" : tag); }}>{tag}</button>)}</div>
          </section>
        </aside>

        <section className="blog-feed" aria-label="Blog articles">
          <div className="blog-feed-heading [display:flex] [justify-content:space-between] [font-size:10px] [letter-spacing:.16em] [color:#77838a] [margin-bottom:22px] [&_span:last-child]:[letter-spacing:0]"><span>THE WEALTH JOURNAL</span><span aria-live="polite">{posts.length} article{posts.length === 1 ? "" : "s"}</span></div>
          {posts.length === 0 && <div className="blog-empty [padding:60px_20px] [background:#f6f7f7] [text-align:center] [&_h2]:[font-size:25px] [&_p]:[margin:15px_0] [&_p]:[font-size:14px] [&_button]:[display:inline-flex] [&_button]:[align-items:center] [&_button]:[gap:12px] [&_button]:[cursor:pointer]"><h2>No articles found</h2><p>Try another search or explore all our articles.</p><button onClick={() => { setQuery(""); setCategory("All articles"); }}>Clear filters <X size={16} /></button></div>}
          {posts.map((post) => {
            const i = BLOG_POSTS.indexOf(post);
            const [day, month, year] = post.date.split(" ");
            return <article key={post.title} id={`article-${i}`} className="blog-article [padding-bottom:42px] [border-bottom:1px_solid_#e3e6e7] [margin-bottom:45px] [scroll-margin-top:100px] [&_h2]:[font-size:clamp(25px,_2.6vw,_35px)] [&_h2]:[font-weight:400] [&_h2]:[line-height:1.22] [&_h2]:[letter-spacing:-.03em] [&_h2]:[margin:13px_0_17px] [&_h2_a:hover]:[color:#9b792d] [&_p]:[font-size:14px] [&_p]:[line-height:1.95] [&_p]:[color:#6c7881] max-[760px]:[margin-bottom:30px] max-[760px]:[padding-bottom:30px]">
              <a href={post.href} target="_blank" rel="noreferrer" className="blog-article-image [display:block] [position:relative] [aspect-ratio:1.95] [background:#f5f7f7] [overflow:hidden] [&:hover_.blog-contain]:[transform:scale(1.025)] max-[760px]:[aspect-ratio:1.8]" aria-label={`Read ${post.title}`}>
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 760px) 90vw, 65vw" className="blog-contain [object-fit:contain] [transition:transform_.4s] motion-reduce:[transition:none]" />
                <span className="blog-date [position:absolute] [top:0] [left:0] [display:flex] [flex-direction:column] [align-items:center] [min-width:65px] [padding:13px_12px] [background:#08283eea] [color:white] [&_strong]:[font-size:25px] [&_strong]:[font-weight:400] [&_strong]:[line-height:1.1] [&_span]:[font-size:12px] [&_span]:[margin-top:3px] [&_small]:[font-size:9px] [&_small]:[color:#c8d0d5] [&_small]:[margin-top:5px] max-[760px]:[min-width:50px] max-[760px]:[padding:9px] max-[760px]:[&_strong]:[font-size:21px]"><strong>{day.replace(/\D/g, "")}</strong><span>{month.slice(0, 3)}</span><small>{year}</small></span>
              </a>
              <div className="blog-meta [display:flex] [align-items:center] [gap:12px] [margin-top:27px] [font-size:10px] [letter-spacing:.06em] [color:#7a8185] [&_span:first-child]:[color:#9b792d] max-[760px]:[flex-wrap:wrap]"><span>{topics[i]}</span><span className="blog-meta-line [width:19px] [height:1px] [background:#bdc5ca]" /><span>SMC Private Wealth</span></div>
              <h2><a href={post.href} target="_blank" rel="noreferrer">{post.title}</a></h2>
              <p>{post.excerpt.replace(/\s+\S+$/, "")}…</p>
              <a href={post.href} target="_blank" rel="noreferrer" className="blog-read-more [display:inline-flex] [align-items:center] [gap:24px] [margin-top:23px] [font-size:11px] [text-transform:uppercase] [letter-spacing:.12em] [&:hover]:[color:#9b792d]">Read article <ArrowRight size={19} /></a>
            </article>;
          })}
          {posts.length > 0 && <div className="blog-endnote [font-size:12px] [color:#7a8185] [text-align:center]">A perspective for every stage of your wealth journey.</div>}
        </section>
      </div>
    </main>
  );
}
