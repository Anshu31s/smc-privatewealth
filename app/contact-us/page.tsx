"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import styles from "./contact.module.css";
import { isValidEmail } from "@/components/ui/footer-section";
import { cn } from "@/lib/utils";

const OFFICES = [
  {
    title: "Corporate Office — Delhi",
    lines: ["SMC Private Wealth", "11/5B, Pusa Road, New Delhi 110005"],
  },
  {
    title: "Registered Office — Delhi",
    lines: ["SMC Global Securities Limited", "11/6B, Shanti Chambers, Pusa Road, New Delhi - 110005"],
  },
  {
    title: "Regional Office — Mumbai",
    lines: ["A/401-402, Lotus Corporate Park, Graham Firth Steel Compound,", "Off Western Express Highway, Goregaon East, Mumbai - 400063"],
  },
  {
    title: "Regional Office — Bangalore",
    lines: ["606, 3rd Floor, Sony Center Building, 80 FT Road,", "4th Block, Koramangala, Bangalore - 560034"],
  },
  {
    title: "Regional Office — Pune",
    lines: ["Goodwill House, Senapati Bapat Road,", "Shivaji Nagar, Pune - 411016"],
  },
];

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!mobile.trim()) next.mobile = "Mobile is required.";
    else if (!/^[6-9]\d{9}$/.test(mobile.replace(/[\s-]/g, "").replace(/^\+?91(?=\d{10}$)/, "")))
      next.mobile = "Enter a valid 10-digit mobile number.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!message.trim()) next.message = "Please write your message.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Website enquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nMobile: ${mobile.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:contactus@smcwealth.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass = (invalid?: string) =>
    cn(
      "h-12 w-full rounded-md border bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2",
      invalid
        ? "border-red-200 focus:border-red-300 focus:ring-red-100"
        : "border-slate-200 focus:border-[#8a6b28]/50 focus:ring-[#8a6b28]/15",
    );

  return (
    <div className={styles.page}>
      <Navbar />
      <main>
        <div className={styles.container}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact us</span></nav>
          <div className={styles.contactGrid}>
            <section className={styles.intro} aria-labelledby="contact-title">
              <p className={styles.eyebrow}>CONTACT SMC PRIVATE WEALTH</p>
              <h1 id="contact-title">How can we<br />help you?</h1>
              <p className={styles.description}>Speak to our team about investments, partnerships or support with your existing relationship.</p>
              <div className={styles.contactMethods}>
                <a href="tel:+911140815200" className={styles.contactMethod}><span className={styles.icon}><Phone size={21} aria-hidden="true" /></span><span><span className={styles.label}>Call our team</span><strong>+91-11-40815200</strong></span><ArrowUpRight size={19} aria-hidden="true" /></a>
                <a href="mailto:contactus@smcwealth.com" className={styles.contactMethod}><span className={styles.icon}><Mail size={21} aria-hidden="true" /></span><span><span className={styles.label}>Email us</span><strong>contactus@smcwealth.com</strong></span><ArrowUpRight size={19} aria-hidden="true" /></a>
              </div>
              <div className={styles.visit}><MapPin size={20} aria-hidden="true" /><div><h2>Visit our corporate office</h2><p>11/5B, Pusa Road<br />New Delhi 110005</p><a href="#offices">View all offices <span aria-hidden="true">↓</span></a></div></div>
            </section>
            <section aria-labelledby="contact-form-title" className={styles.formPanel}>
              <h2 id="contact-form-title">Tell us what you need</h2>
              <p className={styles.formIntro}>Fill in your details to prepare an enquiry in your email app.</p>
              <p className={styles.requiredNote}>All fields are required.</p>
            {sent ? (
              <div role="status"><p className="mt-4 rounded-xl bg-[#faf6ec] px-4 py-5 text-center text-sm font-medium text-slate-700">
                Your email draft is ready. Complete sending in your email app. If it didn’t open, email contactus@smcwealth.com or call us directly.
              </p><button type="button" onClick={() => setSent(false)} className="mt-4 text-sm font-medium underline underline-offset-4">Edit enquiry</button></div>
            ) : (
              <form noValidate onSubmit={submit} className="mt-7 flex flex-col gap-5">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    autoComplete="name"
                    className={inputClass(errors.name)}
                  />
                  {errors.name ? <p id="contact-name-error" className="mt-1.5 text-xs text-red-500">{errors.name}</p> : null}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-mobile" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                      Mobile *
                    </label>
                    <input
                      id="contact-mobile"
                    required
                    aria-invalid={Boolean(errors.mobile)}
                    aria-describedby={errors.mobile ? "contact-mobile-error" : undefined}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/[^\d+\s-]/g, ""))}
                      placeholder="10-digit mobile"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={16}
                      className={inputClass(errors.mobile)}
                    />
                    {errors.mobile ? <p id="contact-mobile-error" className="mt-1.5 text-xs text-red-500">{errors.mobile}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className={inputClass(errors.email)}
                    />
                    {errors.email ? <p id="contact-email-error" className="mt-1.5 text-xs text-red-500">{errors.email}</p> : null}
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    rows={4}
                    className="min-h-24 w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#8a6b28]/50 focus:bg-white focus:ring-2 focus:ring-[#8a6b28]/15"
                  />
                  {errors.message ? <p id="contact-message-error" className="mt-1.5 text-xs text-red-500">{errors.message}</p> : null}
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-md bg-[#082b4c] text-sm font-semibold text-white transition hover:bg-[#174566]"
                >
                  Create email enquiry <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              </form>
            )}
              <p className={styles.formNote}>This form opens your email app. Your enquiry is sent only when you press send there.</p>
            </section>
          </div>
        </div>
        <section id="offices" className={styles.offices} aria-labelledby="offices-title">
          <div className={styles.container}>
            <div className={styles.officeHeading}><div><p className={styles.eyebrow}>OUR LOCATIONS</p><h2 id="offices-title">Find an office near you</h2></div><p>Call our team to arrange a visit.</p></div>
            <div className={styles.mapPanel}>
              <div className={styles.mapHeader}>
                <div><h3>Corporate office · New Delhi</h3><p>11/5B, Pusa Road, New Delhi 110005</p></div>
                <a href="https://www.google.com/maps/search/?api=1&query=11%2F5B+Pusa+Road+New+Delhi+110005" target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
              </div>
              <iframe
                title="SMC Private Wealth corporate office on Pusa Road, New Delhi"
                src="https://www.google.com/maps?q=11%2F5B%20Pusa%20Road%2C%20New%20Delhi%20110005&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className={styles.officeGrid}>{OFFICES.map((office, index) => <article key={office.title} className={styles.office}>
              <div className={styles.officeTop}><span>{index < 2 ? "Delhi" : office.title.split(" — ")[1]}</span><MapPin size={20} strokeWidth={1.5} aria-hidden="true" /></div>
              <h3>{office.title.split(" — ")[0]}</h3>
              <address>{office.lines.map(line => <span key={line}>{line}</span>)}</address>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.lines.join(", "))}`} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens Google Maps in a new tab)</span></a>
            </article>)}</div>
            <p className={styles.registration}>SMC Global Securities Limited <span> CIN L74899DL1994PLC063609 · SEBI PMS INP000006703</span></p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
