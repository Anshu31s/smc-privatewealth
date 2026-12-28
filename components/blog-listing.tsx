"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog";
import styles from "./blog-listing.module.css";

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
    <main className={styles.page}>
      <header className={styles.hero}>
        <Image src="/images/home-slider2.jpg" alt="" fill sizes="100vw" preload className={styles.heroImage} />
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>SMC PRIVATE WEALTH · JOURNAL</span>
          <h1>Ideas. Insights. Perspective.</h1>
          <p>A considered view on markets, investing and your financial future.</p>
          <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/media">Media</Link><span>/</span><span aria-current="page">Blog</span></nav>
        </div>
      </header>

      <div className={styles.tabs} aria-label="Media sections">
        <button onClick={onCoverage}>Coverage <ArrowUpRight size={14} /></button>
        <span aria-current="page">Blog <span className={styles.dot} /></span>
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Explore articles">
          <div className={styles.search}>
            <input aria-label="Search articles" placeholder="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} type="search" />
            <Search size={19} aria-hidden="true" />
          </div>
          <section className={styles.sideSection}>
            <h2>Categories</h2>
            <div className={styles.categories}>{categories.map((name) => (
              <button key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
                <span>{name}</span><span>{name === "All articles" ? "04" : `0${topics.filter((topic) => topic === name).length}`}</span>
              </button>
            ))}</div>
          </section>
          <section className={styles.sideSection}>
            <h2>Latest posts</h2>
            <div className={styles.latest}>{BLOG_POSTS.slice(0, 3).map((post, i) => (
              <a key={post.title} href={`#article-${i}`}>
                <span className={styles.latestImage}><Image src={post.image} alt="" fill sizes="76px" className={styles.contain} /></span>
                <span><small>{post.date}</small><strong>{post.title}</strong></span>
              </a>
            ))}</div>
          </section>
          <section className={styles.advice}>
            <span className={styles.eyebrow}>A PERSONAL PERSPECTIVE</span>
            <h2>Your ambitions.<br />Our expertise.</h2>
            <p>Start a conversation about your wealth journey.</p>
            <Link href="/contact-us">Get in touch <ArrowUpRight size={17} /></Link>
          </section>
          <section className={styles.sideSection}>
            <h2>Explore topics</h2>
            <div className={styles.tags}>{["Investment", "Equity", "Markets", "Financial planning", "Funds"].map((tag) => <button key={tag} onClick={() => { setCategory("All articles"); setQuery(tag === "Markets" ? "market" : tag); }}>{tag}</button>)}</div>
          </section>
        </aside>

        <section className={styles.feed} aria-label="Blog articles">
          <div className={styles.feedHeading}><span>THE WEALTH JOURNAL</span><span aria-live="polite">{posts.length} article{posts.length === 1 ? "" : "s"}</span></div>
          {posts.length === 0 && <div className={styles.empty}><h2>No articles found</h2><p>Try another search or explore all our articles.</p><button onClick={() => { setQuery(""); setCategory("All articles"); }}>Clear filters <X size={16} /></button></div>}
          {posts.map((post) => {
            const i = BLOG_POSTS.indexOf(post);
            const [day, month, year] = post.date.split(" ");
            return <article key={post.title} id={`article-${i}`} className={styles.article}>
              <a href={post.href} target="_blank" rel="noreferrer" className={styles.articleImage} aria-label={`Read ${post.title}`}>
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 760px) 90vw, 65vw" className={styles.contain} />
                <span className={styles.date}><strong>{day.replace(/\D/g, "")}</strong><span>{month.slice(0, 3)}</span><small>{year}</small></span>
              </a>
              <div className={styles.meta}><span>{topics[i]}</span><span className={styles.metaLine} /><span>SMC Private Wealth</span></div>
              <h2><a href={post.href} target="_blank" rel="noreferrer">{post.title}</a></h2>
              <p>{post.excerpt.replace(/\s+\S+$/, "")}…</p>
              <a href={post.href} target="_blank" rel="noreferrer" className={styles.readMore}>Read article <ArrowRight size={19} /></a>
            </article>;
          })}
          {posts.length > 0 && <div className={styles.endnote}>A perspective for every stage of your wealth journey.</div>}
        </section>
      </div>
    </main>
  );
}
