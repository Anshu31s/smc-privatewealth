"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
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

const INFO_TILES = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91-11-40815200",
    href: "tel:+911140815200",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "11/5B, Pusa Road, New Delhi 110005",
    href: "https://www.google.com/maps/search/?api=1&query=11%2F5B+Pusa+Road+New+Delhi+110005",
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: "contactus@smcwealth.com",
    href: "mailto:contactus@smcwealth.com",
  },
  {
    icon: MapPin,
    label: "Visit us",
    value: "Delhi · Mumbai · Bangalore · Pune",
    href: "#offices",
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
      "h-12 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2",
      invalid
        ? "border-red-200 focus:border-red-300 focus:ring-red-100"
        : "border-slate-200 focus:border-[#8a6b28]/50 focus:ring-[#8a6b28]/15",
    );

  const fieldError = (key: string, id: string) =>
    errors[key] ? (
      <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="min-h-screen bg-[#fafaf8] text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-[1200px] px-6 pb-20 pt-10 sm:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-[13px] text-slate-500">
          <Link href="/" className="transition-colors hover:text-slate-900">
            Home
          </Link>
          <ChevronRight aria-hidden className="size-3.5 text-slate-300" />
          <span aria-current="page" className="font-medium text-slate-900">
            Contact Us
          </span>
        </nav>

        <div className="mt-6 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
            Contact Us
          </p>
          <h1 className="mx-auto mt-3 max-w-xl text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl">
            Get in touch with our team
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-slate-600">
            Connect with our experts to discuss your needs and discover how our
            wealth solutions can support your goals.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_-32px_rgba(8,43,76,0.25)] ring-1 ring-slate-900/5">
          <div className="grid md:grid-cols-2 md:divide-x md:divide-slate-100">
            {/* Company information */}
            <section aria-label="Company information" className="p-6 sm:p-9">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Company information
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8">
                {INFO_TILES.map((tile) => (
                  <a
                    key={tile.label}
                    href={tile.href}
                    {...(tile.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group block"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-[#faf3e3] text-[#8a6b28] transition group-hover:bg-[#082b4c] group-hover:text-white">
                      <tile.icon aria-hidden className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <span className="mt-4 block text-sm font-bold text-slate-900">{tile.label}</span>
                    <span className="mt-1 block text-[13px] leading-5 text-slate-500 transition group-hover:text-slate-700">
                      {tile.value}
                    </span>
                  </a>
                ))}
              </div>
              <p className="mt-8 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-400">
                CIN L74899DL1994PLC063609 · SEBI PMS INP000006703
              </p>
            </section>

            {/* Personal information */}
            <section aria-labelledby="contact-form-title" className="border-t border-slate-100 p-6 sm:p-9 md:border-t-0">
              <h2 id="contact-form-title" className="text-xl font-bold tracking-tight text-slate-900">
                Personal information
              </h2>
              {sent ? (
                <div role="status" className="mt-6">
                  <p className="rounded-xl bg-[#faf6ec] px-4 py-5 text-center text-sm font-medium text-slate-700">
                    Your email draft is ready. Complete sending in your email app. If it
                    didn&apos;t open, email contactus@smcwealth.com or call us directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-4 text-sm font-medium underline underline-offset-4"
                  >
                    Edit enquiry
                  </button>
                </div>
              ) : (
                <form noValidate onSubmit={submit} className="mt-6 flex flex-col gap-4">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                      Enter your full name
                    </label>
                    <input
                      id="contact-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      className={inputClass(errors.name)}
                    />
                    {fieldError("name", "contact-name")}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-mobile" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                        Mobile
                      </label>
                      <input
                        id="contact-mobile"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/[^\d+\s-]/g, ""))}
                        placeholder="10-digit mobile"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={16}
                        aria-invalid={Boolean(errors.mobile)}
                        className={inputClass(errors.mobile)}
                      />
                      {fieldError("mobile", "contact-mobile")}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                        Enter your email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        className={inputClass(errors.email)}
                      />
                      {fieldError("email", "contact-email")}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type here"
                      rows={4}
                      aria-invalid={Boolean(errors.message)}
                      className="min-h-24 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#8a6b28]/50 focus:ring-2 focus:ring-[#8a6b28]/15"
                    />
                    {fieldError("message", "contact-message")}
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex h-12 items-center rounded-full bg-[#082b4c] pl-6 pr-1.5 text-sm font-semibold text-white transition hover:bg-[#0e3a63]"
                  >
                    <span className="flex-1 text-left">Submit request</span>
                    <span className="grid size-9 place-items-center rounded-full bg-white text-[#082b4c] transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </button>
                  <p className="text-xs leading-5 text-slate-400">
                    This form opens your email app. Your enquiry is sent only when you press send there.
                  </p>
                </form>
              )}
            </section>
          </div>
        </div>

        {/* Map */}
        <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200/70 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5 sm:px-6">
            <p className="text-sm font-bold text-slate-900">
              Corporate office · New Delhi
              <span className="mt-0.5 block text-xs font-medium text-slate-500">
                11/5B, Pusa Road, New Delhi 110005
              </span>
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=11%2F5B+Pusa+Road+New+Delhi+110005"
              target="_blank"
              rel="noreferrer"
              className="text-[13px] font-semibold text-[#8a6b28] hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="SMC Private Wealth corporate office on Pusa Road, New Delhi"
            src="https://www.google.com/maps?q=11%2F5B%20Pusa%20Road%2C%20New%20Delhi%20110005&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-[300px] w-full border-0 sm:h-[380px]"
          />
        </div>

        {/* Offices */}
        <section id="offices" aria-labelledby="offices-title" className="mt-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6b28]">
            Our locations
          </p>
          <h2 id="offices-title" className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Find an office near you
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <article key={office.title} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-slate-900/5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <MapPin aria-hidden className="size-4 shrink-0 text-[#8a6b28]" />
                  {office.title}
                </h3>
                <address className="mt-2 text-sm not-italic leading-6 text-slate-600">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.lines.join(", "))}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#082b4c] hover:underline"
                >
                  Get directions
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
